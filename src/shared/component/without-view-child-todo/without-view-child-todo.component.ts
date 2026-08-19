import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/shared/model/todo.interface';
import { todos } from 'src/shared/const/todo.data';
import { SnackbarService } from 'src/shared/service/snackbarService';

@Component({
  selector: 'app-without-view-child-todo',
  templateUrl: './without-view-child-todo.component.html',
  styleUrls: ['./without-view-child-todo.component.scss']
})
export class WithoutViewChildTodoComponent implements OnInit {
  todoObj: Itodo[] = todos;
  IsinEditmode = false;
  editId!: number;
  
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }


  addTodo(titleRef:HTMLInputElement, statusRef:HTMLSelectElement){
if(titleRef.value && statusRef.value){
    let newObj:Itodo = {
      id : Date.now(),
      title: titleRef.value,
      completed: statusRef.value == 'true'
    }

    this.todoObj.unshift(newObj);

    titleRef.value = "";
    statusRef.value = "";

    this._snackbar.snackbar('New todo Add Successfullly...')
  }else{
    this._snackbar.snackbar("Fill all fields...")

  }
}


  editTodo(todo:Itodo, titleRef:HTMLInputElement, statusRef:HTMLSelectElement){
    this.IsinEditmode = true;
    this.editId = todo.id;
    titleRef.value = todo.title;
    statusRef.value = todo.completed ? 'true' : 'false';
  }
  

  updateTodo(titleRef:HTMLInputElement, statusRef:HTMLSelectElement){
if(titleRef.value && statusRef.value){

  let updateId = this.editId
    let updateObj:Itodo = {
      id : Date.now(),
      title: titleRef.value,
      completed: statusRef.value == 'true'
    }
    let getIndex = this.todoObj.findIndex(ele => ele.id  === updateId)
    this.todoObj[getIndex] = updateObj;

    this.IsinEditmode = false;
    
    titleRef.value = "";
    statusRef.value = "";

    this._snackbar.snackbar('Todo Update Successfullly...')

  }else{
    this._snackbar.snackbar("Fill all fields...")

  }


  }

  removeTodo(id : number){
    let getConfirm = confirm('You are sure ! you want tot delete it...')
    if(getConfirm){
    let getIndex = this.todoObj.findIndex(ele => ele.id  === id)
    this.todoObj.splice(getIndex,1)
    this._snackbar.snackbar('Todo Delete Successfullly...')

  }
  }
}


