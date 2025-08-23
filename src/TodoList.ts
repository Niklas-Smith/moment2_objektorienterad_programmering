import { ITodo } from "./ItoDo";

// make a class  toDoList that implement IToDo interface
export class TodoList implements ITodo {
task : string;
completed : boolean;
priority : number;
// constructor sätter igång värderna från class
constructor(task: string, completed:boolean, priority:number) {
this.task = task;
this.completed = completed;
this.priority = priority;


}

}


