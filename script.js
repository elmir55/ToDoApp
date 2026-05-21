
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');


// Add Task

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === '') return;

  createTask(taskText);

  taskInput.value = '';
});


// Create Task

function createTask(taskText) {

  const li = document.createElement('li');
  li.classList.add('task-item');

  li.innerHTML = `

    <div class="task-content">
      <input type="checkbox" class="task-check">
      <span>${taskText}</span>
    </div>

    <div class="task-buttons">
      <button class="edit-btn">
        <i class="fa-solid fa-pen"></i>
      </button>

      <button class="delete-btn">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `;


  // Complete Task

  const checkbox = li.querySelector('.task-check');
  const taskSpan = li.querySelector('span');

  checkbox.addEventListener('change', () => {
    taskSpan.classList.toggle('completed');
  });


  // Delete Task

  const deleteBtn = li.querySelector('.delete-btn');

  deleteBtn.addEventListener('click', () => {
    li.remove();
  });


  // Edit Task

  const editBtn = li.querySelector('.edit-btn');

  editBtn.addEventListener('click', () => {

    const newTask = prompt('Edit your task:', taskSpan.textContent);

    if (newTask !== null && newTask.trim() !== '') {
      taskSpan.textContent = newTask;
    }
  });


  taskList.appendChild(li);
}