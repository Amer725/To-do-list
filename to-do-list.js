// Store array of any characters in local storage || json: converts the stored string back to array
let tasksArr=JSON.parse(localStorage.getItem('array'))||[];
// Add Function
function addToArry(){
// Get The input from the textbox
    let todotextbox=document.querySelector('.todolist-input');
    // check if the input not empty
if(todotextbox.value.trim() !== ''){
    // Push a new task 
    tasksArr.push({task:todotextbox.value , completed:false});
    //clear textbox after fill in
    todotextbox.value='';
    //save the upload to local storage if U Refresh ur page
    localStorage.setItem('array',JSON.stringify(tasksArr));
    // Update ur ui
    renderTask(); 
}

}
// To Update UI to display tasks
function renderTask(){
    // Continer selection for task
 divtasks=document.querySelector('.todo-tasks');
 //creat empty string to storethe html generated
let addedhtml=``;
//iterates over each task object
 for(let i=0;i<tasksArr.length; i++){

    addedhtml+= `<div class="${tasksArr[i].completed ? 'task-completed' : 'task'}" id="task-${i}">
            <div class="innerTask">  
            <p class="task-name">${tasksArr[i].task}</p>
             <button class="task-done" onclick="buttonTaskDone(${i});">Done</button>
             <button class="task-delete" onclick="buttonTaskDelete(${i});">Delete</button>
             </div>
            </div>` ;
 }
divtasks.innerHTML=addedhtml;
}
// Clears all tasks 
function restArr(){
    //empty ur tasks
    tasksArr=[];
    // save ur empty in localstorge like temp
    localStorage.setItem('array', JSON.stringify(tasksArr)); 
    // calling 
    renderTask();

    
}
// button delete 
function buttonTaskDelete( i){
    // remove the task by index from  taskarr
tasksArr.splice(i,1);
// update localstorage with modify array
localStorage.setItem('array',JSON.stringify(tasksArr));
// re-render ur UI (User Interface)
renderTask();
}
// Button Marks a task as a completed
function buttonTaskDone(i){
// change the complete status of the tasks at index i to true like first array
    tasksArr[i].completed = true;
    // save the upload array to local storage
    localStorage.setItem('array', JSON.stringify(tasksArr));
    // Re-render ur UI 
    renderTask();
}
// Re-render ur ui
window.onload=renderTask();