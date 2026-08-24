import { fetchProjects, fetchInitialLogs } from './data.js';
import { saveLogs, loadLogs } from './storage.js';

const statusElement = document.getElementById('status');
const retryButton = document.getElementById('retryBtn');
const logForm = document.getElementById('logForm');
const projectSelect = document.getElementById('project');
const filterContainer = document.getElementById('filterContainer');
const logsDisplay = document.getElementById('logsDisplay');
const summaryDisplay = document.getElementById('summaryDisplay');
let projects = [];
let logs = [];
let currentFilter = 'all';

async function loadAllData() {
  try {
    statusElement.textContent = "";

    const startTime = performance.now();
    const [projectsResponse, logsResponse] = await Promise.all([fetchProjects(), fetchInitialLogs()]);
    projects = projectsResponse;
    const endTime = performance.now();
    const duration = (endTime - startTime).toFixed(2);

    statusElement.textContent = `Data loaded in ${duration} ms`;
    retryButton.hidden = true;
    logForm.hidden = false;

    console.log(`Data loaded in ${duration} ms`);
    console.log("Both loaded:", projects, logs);


    const savedUserLogs = loadLogs();
    // logs = [...savedUserLogs, ...logsResponse];
    logs = Array.from(
            new Map([...savedUserLogs, ...logsResponse].map(log => [log.id, log])).values()
        );

    buildFormProjectSelect();
    buildFilterButtons();
    renderLogs();
  } catch (error) {
    statusElement.textContent = `Error loading data: ${error}`;
    retryButton.hidden = false;

    console.error("One of the methods failed:", error);
  }
}

function renderLogs() {
  let visibleCount = 0;
  let totalHours = 0;

  logsDisplay.textContent = '';

  logs.forEach(log => {
    if (currentFilter !== 'all' && log.project !== currentFilter) {
      return;
    }
    const logRow = document.createElement('div');

    const textSpan = document.createElement('span');
    if (log.project && log.project !== '') {
      textSpan.textContent += `${log.project}: `;
    }
    textSpan.textContent += `${log.task} (${log.hours} hrs)`;
    if (log.date && log.date !== '') {
      textSpan.textContent += ` on ${log.date}`;
    }
    // Inline delete button element containing structural mapping key metadata
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.dataset.id = log.id;
    deleteBtn.textContent = 'Delete';

    logRow.appendChild(textSpan);
    logRow.appendChild(deleteBtn);
    logsDisplay.appendChild(logRow);

    visibleCount++;
    totalHours += log.hours;
  });

  summaryDisplay.textContent = `Total Hours: ${totalHours} | Visible Logs: ${visibleCount}`;

}

function buildFilterButtons() {
  // Clear out old buttons and set up the default baseline "All" option
  filterContainer.textContent = '';

  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.dataset.project = 'all';
  allBtn.textContent = 'All Projects';
  filterContainer.appendChild(allBtn);

  // Create a data attribute button for each resolved string profile
  projects.forEach(project => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.project = project; // Store target mapping inside custom data asset
    btn.textContent = project;
    filterContainer.appendChild(btn);
  });
}

function buildFormProjectSelect() {
  projects.forEach(project => {
    const option = document.createElement('option');
    option.value = project;
    option.textContent = project;
    projectSelect.appendChild(option);
  });
}

logForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const taskError = document.getElementById('taskError');
  const hoursError = document.getElementById('hoursError');

  taskError.textContent = '';
  hoursError.textContent = '';
  let isValid = true;

  const taskValue = document.getElementById('task').value;
  const hoursValue = parseFloat(document.getElementById('hours').value);
  const projectValue = projectSelect.value;
  const dateValue = document.getElementById('date').value;

  if (taskValue.trim() === '') {
    taskError.textContent = 'Task must not be blank or whitespace-only.';
    isValid = false;
  }

  if (!hoursValue || hoursValue <= 0) {
    hoursError.textContent = 'Hours must be a positive number.';
    isValid = false;
  }

  if (!isValid) {
    console.log('Form validation failed.');
    return;
  }

  const newLog = {
    id: 'l' + (logs.length + 1),
    task: taskValue.trim(),
    hours: hoursValue,
    project: projectValue,
    date: dateValue
  };

  logs = [newLog, ...logs];

  saveLogs(logs);

  console.log('Valid Form Data Submitted:', newLog);
  logForm.reset();
  renderLogs();
});

filterContainer.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON') {
    console.log(event.target.innerText)
    currentFilter = event.target.dataset.project;
    renderLogs();
  }
});

logsDisplay.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON') {
    const targetId = event.target.dataset.id;
    logs = logs.filter(log => log.id !== targetId);
    renderLogs();
  }
});

retryButton.addEventListener('click', loadAllData);
loadAllData();