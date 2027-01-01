import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccessModifiers } from './access-modifiers';

describe('AccessModifiers', () => {
  let component: AccessModifiers;
  let fixture: ComponentFixture<AccessModifiers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessModifiers],
    }).compileComponents();

    fixture = TestBed.createComponent(AccessModifiers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
