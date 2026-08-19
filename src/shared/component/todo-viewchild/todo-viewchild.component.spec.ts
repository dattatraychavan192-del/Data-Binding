import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoViewchildComponent } from './todo-viewchild.component';

describe('TodoViewchildComponent', () => {
  let component: TodoViewchildComponent;
  let fixture: ComponentFixture<TodoViewchildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoViewchildComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoViewchildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
