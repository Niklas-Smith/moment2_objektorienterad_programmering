import { TodoList } from "./TodoList";
import {ToDoListManger} from "./ToDoListManger";

let toDoListManger = new ToDoListManger();

const taskForm = document.querySelector("#add_task") as HTMLFormElement
taskForm.addEventListener("submit",(event) =>{
event.preventDefault();
addTodo();

} )


function addTodo ():boolean {
const taskInput = document.getElementById("task") as HTMLInputElement
const priorityInput = document.getElementById("priority") as HTMLInputElement

const task = taskInput.value
const priority = Number(priorityInput.value)

if(task && priority!=1 && priority!=2 &&priority!= 3)  {

return false

} 
 else  {

const newTask = new TodoList(task,priority)
toDoListManger.addTodo(newTask)


getTodos()

return true
 }



}

function getTodos() {

console.log(toDoListManger);
const todo = toDoListManger.getTodo() 
console.log("det finns " + todo.length)
const toDoList = document.querySelector(".ul_tasks") as HTMLUListElement

if(toDoList) {
toDoList.innerHTML = ""
todo.forEach((task)=>{
  const liEl = document.createElement("li")
  const taskInfo = document.createTextNode(`Upggiften är:${task.task} är prioritet${task.priority} och är ${task.completed} `)

   liEl.appendChild(taskInfo)
   toDoList.appendChild(liEl)
} )


}


}