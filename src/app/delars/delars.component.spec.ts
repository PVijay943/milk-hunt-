import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DelarsComponent } from './delars.component';

describe('DelarsComponent', () => {
  let component: DelarsComponent;
  let fixture: ComponentFixture<DelarsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DelarsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DelarsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
