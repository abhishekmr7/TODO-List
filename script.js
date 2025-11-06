let tasks = [];
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const searchBox = document.getElementById('searchBox');
const tasksList = document.getElementById('tasksList');

addBtn.addEventListener('click', addTask);
clearBtn.addEventListener('click', clearAll);
searchBox.addEventListener('input', searchTasks);
taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) {
    alert('Please enter a task!');
    return;
  }
  tasks.push({ id: Date.now(), text: taskText, completed: false });
  taskInput.value = '';
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;
  renderTasks();
}

function clearAll() {
  if (!tasks.length) {
    alert('No tasks to clear!');
    return;
  }
  if (confirm('Are you sure you want to clear all tasks?')) {
    tasks = [];
    renderTasks();
  }
}

function searchTasks(e) {
  const text = e.target.value.toLowerCase();
  document.querySelectorAll('.task-item').forEach(item => {
    const t = item.querySelector('.task-text').textContent.toLowerCase();
    item.style.display = t.includes(text) ? 'flex' : 'none';
  });
}

function renderTasks() {
  if (!tasks.length) {
    tasksList.innerHTML = '<li class="no-tasks">No tasks yet. Add one above!</li>';
    return;
  }
  tasksList.innerHTML = tasks.map(t => `
    <li class="task-item ${t.completed ? 'completed' : ''}">
      <input type="checkbox" class="task-checkbox" ${t.completed ? 'checked' : ''} onchange="toggleComplete(${t.id})">
      <span class="task-text">${t.text}</span>
      <button class="delete-btn" onclick="deleteTask(${t.id})">✕</button>
    </li>`).join('');
}
// function AddTask(){
//     const text=taskInput.value
//     if(text !=""){
//         tasks.push(text)
//         taskInput.value=""
//     }
//     renderTasks();


// }

// function addbutton(){
//     addBtn.addEventListener('click',AddTask);
//     renderTasks();
// }

// function search(e){
//     const text = e.target.value.toLowerCase();
//     tasks => tasks.filter(tasks.toLowerCase().includes(text))
//     renderTasks()
        
//  }

// function complete(id){
//   const task = task.find(id => id == id)
//   if(task){
//     task.completed =!task.completed;
//   }
//   renderTasks();

// }
// function deleteId(id){
//     task.filter(t => t.id !==id);
//     renderTasks();
// }
// function renderTasks(){
//   if(tasks.length !=tasks){
//     alert(<h1>There is no more tasks</h1>)
//   }
//   tasksList.innerHTML=taks.map(t => <li className="text ${t.completed}?'completed' :"")">
//     <input
// }