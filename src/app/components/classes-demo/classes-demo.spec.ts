import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClassesDemo } from './classes-demo';

describe('ClassesDemo', () => {
  let component: ClassesDemo;
  let fixture: ComponentFixture<ClassesDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassesDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(ClassesDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
