import { TodoList } from "./TodoList";


export class localstorage {

static saveToLocalStorage(toDoLists : TodoList[] ) {

 localStorage.setItem('toDoLists', JSON.stringify(toDoLists));

}

static loadFromLocalStorage():TodoList[] {
const getTodoList = localStorage.getitem("toDoLists")


if(getTodoList) {

    const toDoListData = JSON.parse(getTodoList);
    return toDoListData.map((c: {task:string;completed:false; priority : number   }  ) =>
    new TodoList(c.task, c.priority))

} else {
return [];

}

}


}  