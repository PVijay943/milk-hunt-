import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdimdashComponent } from './adimdash.component';

describe('AdimdashComponent', () => {
  let component: AdimdashComponent;
  let fixture: ComponentFixture<AdimdashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdimdashComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdimdashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
