document.addEventListener("DOMContentLoaded", () => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'));
    if(storedTasks){
        storedTasks.forEach((task)=> tasks.push(task));
        updateTasklist();
    }
});

let tasks = [];

const taskList = document.getElementById('taskList');

const addTask = () => {
    const taskInput =  document.getElementById('taskInput');
    const text = taskInput.value.trim();
    if(text){
        tasks.push({ text: text, completed: false });
    } else {
        alert("Please enter a task");
    }
    updateTasklist();
    taskInput.value= '';
};
const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTasklist();
};
const deleteTask = (index) => {
    tasks.splice(index, 1);
    updateTasklist();
};
const editTask = (index) => {
    const taskInput = document.getElementById('taskInput');
    taskInput.value = tasks[index].text;
    tasks.splice(index, 1);
    updateTasklist();
};
const sortTask = () =>{
    tasks.sort((a,b)=> a.completed - b.completed);
};
const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
};
const updateStats = () => {
    const completedTasks = tasks.filter((task) => task.completed).length;
    const totalTasks = tasks.length;
    const progress = totalTasks ? (completedTasks/totalTasks) * 100 : 0;
    const progressBar = document.getElementById('progress');
    progressBar.style.width = `${progress}%`;
    const numbers = document.getElementById('numbers');
    numbers.innerText = `${completedTasks} / ${totalTasks}`;
    if(tasks.length && completedTasks === totalTasks)
        blastConfettie();
}   
const updateTasklist = () => {
    sortTask();
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <div class = "taskItem">
                <div class = "task ${task.completed ? "completed" : ""}">
                    <input type = "checkbox" class = "checkbox" ${
                        task.completed ? "checked" : ""
                    } />
                    <p>${task.text}</p>
                </div>
                <div class = "icons">
                    <i class="fa-regular fa-pen-to-square" onClick="editTask(${index})"></i>
                    <i class="fa-solid fa-trash-can" onClick="deleteTask(${index})" ></i>
                </div>
            </div>
        `;
        listItem.addEventListener('change', () => toggleTaskComplete(index));
        taskList.appendChild(listItem);        
    });
    updateStats();
    saveTasks();
};
const blastConfettie = () => {
    confetti({
        origin: { x: 0.5, y: 0.5 },	
        count: 1000,			
        size: 1,			
        velocity: 100,		
        spread: 70,
        fade: true		
    });
};
// run on clicking the add button
document.getElementById('newTask').addEventListener('click', function(e){
    e.preventDefault();
    addTask();
});