document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskNameInput = document.getElementById('task-name');
    const taskPriorityInput = document.getElementById('task-priority');
    const taskContainer = document.getElementById('task-container');
    const taskCountDisplay = document.getElementById('task-count');
    const clearAllBtn = document.getElementById('clear-all');

    let tasks = JSON.parse(localStorage.getItem('classroom-tasks')) || [];

    function updateStats() {
        taskCountDisplay.textContent = tasks.length;
    }

    function saveToStorage() {
        localStorage.setItem('classroom-tasks', JSON.stringify(tasks));
        updateStats();
    }

    function renderTasks() {
        taskContainer.innerHTML = '';
        tasks.forEach((task, index) => {
            const card = document.createElement('div');
            card.className = `task-card ${task.priority}`;
            
            card.innerHTML = `
                <div>
                    <h3>${task.name}</h3>
                    <small>Priority: ${task.priority.toUpperCase()}</small>
                </div>
                <div class="task-actions">
                    <button onclick="removeTask(${index})">Complete</button>
                </div>
            `;
            taskContainer.appendChild(card);
        });
        updateStats();
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newTask = {
            name: taskNameInput.value,
            priority: taskPriorityInput.value,
            id: Date.now()
        };

        tasks.push(newTask);
        saveToStorage();
        renderTasks();
        taskForm.reset();
    });

    window.removeTask = (index) => {
        tasks.splice(index, 1);
        saveToStorage();
        renderTasks();
    };

    clearAllBtn.addEventListener('click', () => {
        if(confirm('Clear all tasks?')) {
            tasks = [];
            saveToStorage();
            renderTasks();
        }
    });

    renderTasks();
});