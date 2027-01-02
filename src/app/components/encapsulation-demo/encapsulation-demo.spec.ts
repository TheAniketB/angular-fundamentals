import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EncapsulationDemo } from './encapsulation-demo';

describe('EncapsulationDemo', () => {
  let component: EncapsulationDemo;
  let fixture: ComponentFixture<EncapsulationDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EncapsulationDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(EncapsulationDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
