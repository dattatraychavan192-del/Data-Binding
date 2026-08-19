import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { todos } from 'src/shared/const/todo.data';
import { Itodo } from 'src/shared/model/todo.interface';
import { MatSnackBar} from '@angular/material/snack-bar';
import { SnackbarService } from 'src/shared/service/snackbarService';

@Component({
  selector: 'app-todo-viewchild',
  templateUrl: './todo-viewchild.component.html',
  styleUrls: ['./todo-viewchild.component.scss']
})
export class TodoViewchildComponent implements OnInit {
todoData : Itodo[] = todos
editId !: number;
IsinEditmode!: boolean;

@ViewChild('titleRef') titleRef !: ElementRef;
@ViewChild('statusRef') statusRef !: ElementRef;

  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }


  addTodo() {
    if(this.titleRef.nativeElement.value && this.statusRef.nativeElement.value){
    let newObj: Itodo = {
      id: Date.now(),
      title : this.titleRef.nativeElement.value,
      completed : this.statusRef.nativeElement.value === 'true'
    };

    this.todoData.unshift(newObj);

    this.titleRef.nativeElement.value = "";
    this.statusRef.nativeElement.value = "";

    this._snackbar.snackbar("New Todo Add Successfully")
  }else{
    this._snackbar.snackbar("Fill all fields...")

  }
  }

  editTodo(todo: Itodo){
    this.IsinEditmode = true;
    this.editId = todo.id;
    this.titleRef.nativeElement.value = todo.title;
    this.statusRef.nativeElement.value = todo.completed === true;
  }


  removeTodo(id : number){
    let getConfirm = confirm("You want to delete todo ?")
    let getIndex = this.todoData.findIndex(ele => ele.id === id)
    this.todoData.splice(getIndex,1);

    this._snackbar.snackbar("Doto Delete Successfully")

  }


  updateTodo(){
    let updateId = this.editId;
    let updateObj: Itodo = {
      id: Date.now(),
      title : this.titleRef.nativeElement.value,
      completed : this.statusRef.nativeElement.value === 'true'
    };

    let getIndex = this.todoData.findIndex(ele => ele.id === updateId)
    
    this.todoData[getIndex] = updateObj;

    this.titleRef.nativeElement.value = "";
    this.statusRef.nativeElement.value = "";

    this._snackbar.snackbar("Todo Update Successfully")

  }


}
