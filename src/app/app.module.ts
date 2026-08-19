import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoViewchildComponent } from '../shared/component/todo-viewchild/todo-viewchild.component'
import { TowWayDataBindingComponent } from "../shared/component/tow-way-data-binding/tow-way-data-binding.component";
import { WithoutViewChildTodoComponent } from "../shared/component/without-view-child-todo/without-view-child-todo.component";
import { FormsModule } from "@angular/forms";
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
@NgModule({
  declarations: [
    AppComponent,
    TodoViewchildComponent,
    TowWayDataBindingComponent,
    WithoutViewChildTodoComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
