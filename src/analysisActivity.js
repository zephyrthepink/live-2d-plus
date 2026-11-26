// Track overlapping requests so a completed request cannot clear another's cue.
const requests = new Set();
const listeners = new Set();

function publish() {
    for (const listener of listeners) {
        try { listener(requests.size); } catch (error) {
            console.error('[Live2D+ Thinking] Activity listener failed:', error);
        }
    }
}

export function beginAnalysisActivity() {
    const request = {};
    requests.add(request);
    publish();
    return () => {
        if (requests.delete(request)) publish();
    };
}

export function subscribeAnalysisActivity(listener) {
    listeners.add(listener);
    listener(requests.size);
    return () => listeners.delete(listener);
}
