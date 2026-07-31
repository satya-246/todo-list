// When page loads - get saved tasks from localStorage
window.onload = function() {
    loadTasks();
}

// Add task function
function addTask() {
    // Get what user typed
    let input = document.getElementById('taskInput');
    let taskText = input.value.trim();

    // If input is empty - stop
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create the task in list
    createTaskElement(taskText, false);

    // Clear input box
    input.value = '';

    // Save to localStorage
    saveTasks();
}

// Create task element function
function createTaskElement(taskText, isCompleted) {
    // Get the task list
    let taskList = document.getElementById('taskList');

    // Create new list item
    let li = document.createElement('li');

    // If task was completed before - add completed class
    if (isCompleted) {
        li.classList.add('completed');
    }

    // Create task text
    let span = document.createElement('span');
    span.textContent = taskText;

    // Create complete button
    let completeBtn = document.createElement('button');
    completeBtn.textContent = '✅ Done';
    completeBtn.classList.add('btn-complete');
    completeBtn.onclick = function() {
        li.classList.toggle('completed');
        saveTasks();
    }

    // Create delete button
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = '❌ Delete';
    deleteBtn.classList.add('btn-delete');
    deleteBtn.onclick = function() {
        li.remove();
        saveTasks();
    }

    // Create button div
    let btnDiv = document.createElement('div');
    btnDiv.appendChild(completeBtn);
    btnDiv.appendChild(deleteBtn);

    // Put everything inside li
    li.appendChild(span);
    li.appendChild(btnDiv);

    // Add li to task list
    taskList.appendChild(li);
}

// Save tasks to localStorage
function saveTasks() {
    let tasks = [];
    let items = document.querySelectorAll('#taskList li');

    items.forEach(function(item) {
        tasks.push({
            text: item.querySelector('span').textContent,
            completed: item.classList.contains('completed')
        });
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    let saved = localStorage.getItem('tasks');

    if (saved) {
        let tasks = JSON.parse(saved);
        tasks.forEach(function(task) {
            createTaskElement(task.text, task.completed);
        });
    }
}