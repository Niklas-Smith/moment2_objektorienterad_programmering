import { TodoList } from "./TodoList";


export class localstorage {

static saveToLocalStorage(toDoLists : TodoList[] ) {

 localStorage.setItem('toDoLists', JSON.stringify(toDoLists));

}

static loadFromLocalStorage():TodoList[] {
const getTodoList = localStorage.getitem("toDoLists")


if(getTodoList) {

    const toDoListData = JSON.parse(getTodoList);
    return toDoListData.map((c: {task:string; completed:boolean; priority : number   }  ) =>
    new TodoList(c.task,c.completed, c.priority))

} else {
return [];

}

}


}  