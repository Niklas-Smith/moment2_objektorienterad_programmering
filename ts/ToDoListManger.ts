import { TodoList } from "./TodoList";
import { localstorage } from "./localstorage";


export class ToDoListManger {

private toDoLists: TodoList[] = [];

    constructor() {
        this.toDoLists = localstorage.loadFromLocalStorage();
    }

  public addTodo(TodoList: TodoList):void {
this.toDoLists.push[TodoList];
localstorage.saveToLocalStorage(this.toDoLists);


  }


  public deleteTodo(task:string):void {
 this.toDoLists = this.toDoLists.filter(c => c.task !== task)
localstorage.saveToLocalStorage(this.toDoLists);
  }

  public getTodo():TodoList[] {
return this.toDoLists

  }

}   