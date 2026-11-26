function finite(value, fallback = null) {
    return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

// Cubism 4 exposes parameter IDs through its core wrapper. The bundled
// Cubism 2 runtime keeps the IDs and limits on its model context.
export function readModelParameters(model) {
    const core = model?.internalModel?.coreModel;
    if (!core) return [];
    const context = core.getModelContext?.();
    const ids = core._parameterIds ?? core._model?.parameters?.ids ?? context?._$pb;
    if (!ids) return [];
    return Array.from(ids, (rawId, index) => ({
        id: String(rawId),
        index,
        min: finite(core.getParameterMinimumValue?.(index) ?? context?.getParamMin?.(index), 0),
        max: finite(core.getParameterMaximumValue?.(index) ?? context?.getParamMax?.(index), 1),
        defaultValue: finite(core.getParameterDefaultValue?.(index)),
        value: finite(core.getParameterValueByIndex?.(index) ?? core.getParamFloat?.(index), 0),
    }));
}

const defaultLipSyncIds = new WeakMap();

export function readDefaultLipSyncIds(model) {
    return model ? [...(defaultLipSyncIds.get(model) ?? model.internalModel?.motionManager?.lipSyncIds ?? [])] : [];
}

function readValue(core, index) {
    return core.getParameterValueByIndex?.(index) ?? core.getParamFloat?.(index);
}

function writeValue(core, parameter, value) {
    const clamped = Math.min(parameter.max, Math.max(parameter.min, value));
    if (typeof core.setParameterValueByIndex === 'function') core.setParameterValueByIndex(parameter.index, clamped);
    else core.setParamFloat?.(parameter.index, clamped);
}

export function createModelParameterController(model) {
    const internal = model?.internalModel;
    const core = internal?.coreModel;
    const manager = internal?.motionManager;
    if (!core || !manager) return null;
    const parameters = new Map(readModelParameters(model).map((parameter) => [parameter.id, parameter]));
    const defaults = readDefaultLipSyncIds(model);
    defaultLipSyncIds.set(model, defaults);
    let heldValues = new Map();
    const previousValues = new Map();
    let destroyed = false;

    const applyHeldValues = () => {
        for (const [id, value] of heldValues) writeValue(core, parameters.get(id), value);
    };
    // Both runtimes emit this after motions, expressions, physics, and lip-sync,
    // immediately before the core computes the drawable mesh.
    internal.on?.('beforeModelUpdate', applyHeldValues);

    const update = (settings = {}) => {
        if (destroyed) return;
        const id = settings.lipSyncParameterId;
        manager.lipSyncIds = settings.lipSyncOverrideEnabled && parameters.has(id) ? [id] : [...defaults];
        const next = new Map(Object.entries(settings.manualParameterValues || {})
            .filter(([key, value]) => parameters.has(key) && finite(value) !== null));
        for (const [key, value] of previousValues) {
            if (!next.has(key)) {
                writeValue(core, parameters.get(key), value);
                previousValues.delete(key);
            }
        }
        for (const key of next.keys()) {
            if (!previousValues.has(key)) previousValues.set(key, finite(readValue(core, parameters.get(key).index), 0));
        }
        heldValues = next;
        applyHeldValues();
    };

    const destroy = () => {
        if (destroyed) return;
        update();
        destroyed = true;
        internal.off?.('beforeModelUpdate', applyHeldValues);
    };
    return { update, destroy };
}
