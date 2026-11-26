// Own only the temporary analysis cue. Playback takes precedence over it.
export function createThinkingCueController({ apply, reset, onError = console.error }) {
    let session = null;
    let latest = null;

    const stop = () => {
        if (!session) return;
        const previous = session;
        session = null;
        previous.manager?.off?.('motionFinish', previous.repeat);
        reset(previous.model, previous.cue);
    };

    const update = ({ model, cue = {}, active = false, playing = false }) => {
        latest = { model, cue, active, playing };
        const eligible = model && cue.enabled && active && !playing && (cue.motion || cue.expression);
        if (session && (!eligible || session.model !== model
            || session.cue.motion !== cue.motion || session.cue.expression !== cue.expression)) stop();
        if (!eligible || session) return;

        const current = { model, cue: { ...cue }, manager: model.internalModel?.motionManager };
        session = current;
        const shouldContinue = () => session === current;
        let applying = false;
        const play = async (motionOnly = false) => {
            if (applying || !shouldContinue()) return;
            applying = true;
            try {
                await apply(model, motionOnly ? { ...current.cue, expression: '' } : current.cue, shouldContinue);
            } catch (error) {
                onError(error);
            } finally {
                applying = false;
            }
        };
        current.repeat = () => { if (current.cue.motion) void play(true); };
        current.manager?.on?.('motionFinish', current.repeat);
        void play();
    };

    return {
        update,
        stop,
        setPlaying: (playing) => { if (latest) update({ ...latest, playing }); },
        destroy: () => { latest = null; stop(); },
    };
}
