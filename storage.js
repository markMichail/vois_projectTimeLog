const STORAGE_KEY = 'projectLogs';

export function saveLogs(logs) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch (error) {
        console.error('Failed to save logs to localStorage:', error);
    }
}

export function loadLogs() {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) return [];

    try {
        const parsed = JSON.parse(rawData);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error('LocalStorage corrupt, resetting log data:', error);
        return [];
    }
}