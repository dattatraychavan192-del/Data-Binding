import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WithoutViewChildTodoComponent } from './without-view-child-todo.component';

describe('WithoutViewChildTodoComponent', () => {
  let component: WithoutViewChildTodoComponent;
  let fixture: ComponentFixture<WithoutViewChildTodoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WithoutViewChildTodoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WithoutViewChildTodoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
