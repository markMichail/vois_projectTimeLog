const PROJECTS = ['Website', 'Mobile App', 'API', 'Research', 'Support'];
const wait = ms => new Promise(res => setTimeout(res, ms));
export async function fetchProjects() {
    await wait(300);
    return [...PROJECTS];
}
export async function fetchInitialLogs() {
    await wait(500);
    if (Math.random() < 0.25) throw new Error('NETWORK_ERROR');
    return [
        { id: 'l1', task: 'Navbar refactor', hours: 2.5, project: 'Website', date: '2026-07-01' },
        { id: 'l2', task: 'Auth endpoint', hours: 3, project: 'API', date: '2026-07-02' },
        { id: 'l3', task: 'UI bug fix', hours: 1.5, project: 'Mobile App', date: '2026-07-04' },
        { id: 'l4', task: 'Tech spikes', hours: 4, project: 'Research', date: '2026-07-06' },
        { id: 'l5', task: 'Client support', hours: 2, project: 'Support', date: '2026-07-08' },
    ];
}