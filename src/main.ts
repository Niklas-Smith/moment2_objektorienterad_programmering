// har använt https://github.com/larslu/contactViteApp  från läraren som inspiration 


import { TodoList } from "./TodoList";
import {ToDoListManger} from "./ToDoListManger";
// skapar en varibel som innhåller ToDoListManger()
let toDoListManger = new ToDoListManger();
// skapar en varibel som innhåller en form
const taskForm = document.querySelector("#add_task") as HTMLFormElement

// ge taskfrom en addEventListener som på sumbit anropa function addtodo() 
taskForm.addEventListener("submit",(event) =>{
event.preventDefault();
addTodo();

} )

// function som tar input.value och spara i localstorage 
function addTodo ():boolean {
  // skapar varibeler som innhåller input element från form
const taskInput = document.getElementById("task") as HTMLInputElement
const priorityInput = document.getElementById("priority") as HTMLInputElement
  // skapar varibeler som håller value från de två varibler ovan.
const task = taskInput.value
const priority = Number(priorityInput.value)

// om inte task och priority inte är 1,2 eller 3 ge fel medelande  "måste fylla in task och priority måste vara 1,2 eller 3" och stoppar post
if(task && priority !=1 && priority !=2 &&priority != 3)  {

let wrongInputMessage = document.getElementById("wrong_input")
if(wrongInputMessage) {

wrongInputMessage.innerHTML = "Måste fylla in task och priority måste vara 1,2 eller 3"

}

return false

}  





 else  {
// om rätt input så spara ny todolist i loccalstoarge 
const newTask = new TodoList(task,false,priority)
toDoListManger.addTodo(newTask)


getTodos()

return true
 }



}

// function som hämtar in från localstorage och skriver ut till skärmen
function getTodos() {


const todo = toDoListManger.getTodo() 

const toDoList = document.querySelector(".ul_tasks") as HTMLUListElement

if(toDoList) {
toDoList.innerHTML = ""

/* detta blir                           
 <section>
<ul class="ul_tasks">
<li>  `Upggiften är:${task.task} är prioritet${task.priority} och är ${task.completed}    </li>
</ul>
</section>
     sedan två knappar en som man kan ta bort med och en för att markera och uppgiften (task) är klar
*/
todo.forEach((task)=>{
  const liEl = document.createElement("li")
  liEl.className = "todo_li"
  const taskInfo = document.createTextNode(`Upggiften är: ${task.task} och är av prioritet${task.priority}  `)

   liEl.appendChild(taskInfo)
   toDoList.appendChild(liEl)
 const deleteButton = document.createElement("button")
     deleteButton.textContent = "Ta bort"
     deleteButton.className = "delete_button"
     toDoList.appendChild(deleteButton)
 const toggleButton = document.createElement("button")
     toggleButton.textContent = "gjord"
     toggleButton.className = "toggle_button"
     toggleButton.id = task.task
     toDoList.appendChild(toggleButton)

    deleteButton.addEventListener("click", ()=>  removeTask(task.task))
    toggleButton.addEventListener("click", ()=> markTodoCompleted(task.task))
      
// om task är klar/completed ändra style (css) till textDecoration = "line-through". color = "red" och textDecorationThickness = "3px" för liEl
    if(task.completed) {
      liEl.style.textDecoration = "line-through"
          liEl.style.color = "red"
         liEl.style.textDecorationThickness = "3px"

    }

       
} )

}

}
// function för att ta bort uppgift (task)
function removeTask(task:string) {
toDoListManger.deleteTodo(task)
getTodos()
}



getTodos()


// function att markera att uppfiten är klar (hämtar från localstorage och spara om)
function markTodoCompleted (taskName:string) {
const todoInfo = toDoListManger.getTodo() 


// använder map för att kunna bytta mellan true/false för todo.completed
 let taskInfoMark = todoInfo.map(todo =>{
        if(todo.task === taskName) {
            return {...todo, completed: !todo.completed};

        }

      return todo
    
   }) 

  
   // spara till localstorage och stringify taskInfoMark
   localStorage.setItem("toDoLists" , JSON.stringify(taskInfoMark))

  // laddar om sidan
window.location.reload()

}


