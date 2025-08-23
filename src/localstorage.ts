import { TodoList } from "./TodoList";


export class localstorage {

// spara till localstorage
static saveToLocalStorage(toDoLists : TodoList[] ) {

 localStorage.setItem('toDoLists', JSON.stringify(toDoLists));

}
// hämtar från localstorage
static loadFromLocalStorage():TodoList[] {
const getTodoList = localStorage.getItem("toDoLists")


if(getTodoList) {
 // använder map för att skapar new todolist (hur den ska vara strukterade och gå igenom den)
    const toDoListData = JSON.parse(getTodoList);
    return toDoListData.map((c: {task:string;completed:boolean; priority : number   }  ) =>
    new TodoList(c.task,c.completed, c.priority))

} else {
return [];

}

}


}  
