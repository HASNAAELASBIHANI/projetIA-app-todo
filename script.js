// Sélection des éléments
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Charger les tâches depuis localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Afficher les tâches
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button class="completeBtn">✔️</button>
                <button class="deleteBtn">🗑️</button>
            </div>
        `;

        // Marquer comme terminée
        li.querySelector('.completeBtn').addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        // Supprimer la tâche
        li.querySelector('.deleteBtn').addEventListener('click', () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        taskList.appendChild(li);
    });
}

// Sauvegarder les tâches
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Ajouter une nouvelle tâche
addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text !== '') {
        tasks.push({ text, completed: false });
        taskInput.value = '';
        saveTasks();
        renderTasks();
    }
});

// Ajouter tâche avec Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});

// Initialiser
renderTasks();