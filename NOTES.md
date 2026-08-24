Q1. How did you make the two requests run at the same time? Paste a comment showing what the sequential version would look like and explain why it is slower.
A: I used Promise.all() to make JS execute the requests asynchronous
async function loadAllData() {
    try {
        const projectsResponse = await fetchProjects(); 
        const logsResponse = await fetchInitialLogs();
    } catch (error) {
        console.error("One of the methods failed:", error);
    }
}


Q2. Why is event delegation a better fit for the project filter buttons than adding a listener to each one?
A: it attaches a single event listener to a parent element instead of adding individual listeners to every single button.