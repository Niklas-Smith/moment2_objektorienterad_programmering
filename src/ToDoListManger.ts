import { TodoList } from "./TodoList";
import { localstorage } from "./localstorage";
export class ToDoListManger {
// skapar array för mina att göra saker
private toDoLists: TodoList[] = [];
      // fyller på arrayen med att göra uppgifter från localstorage
    constructor() {
        this.toDoLists = localstorage.loadFromLocalStorage();
    }
 // använder push för att lägga till toDoList och sen spara till localstorage
  public addTodo(toDoList: TodoList):void {
this.toDoLists.push(toDoList);
localstorage.saveToLocalStorage(this.toDoLists);


  }

  // används för att ta bort om man man har lika task
  public deleteTodo(task:string):void {
 this.toDoLists = this.toDoLists.filter(c => c.task !== task)
localstorage.saveToLocalStorage(this.toDoLists);
  }
  //hämtar in att göra uppgifter 
  public getTodo():TodoList[] {
return this.toDoLists

  }

}   