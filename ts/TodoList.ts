import { ITodo } from "./ItoDo";


export class TodoList implements ITodo {
task : string;
completed : boolean;
priority : 1|2|3;

constructor(task: string, completed:boolean, priority:1|2|3) {
this.task = task;
this.completed = completed;
this.priority = priority;


}

}