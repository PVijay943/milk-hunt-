import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MycustomersComponent } from './mycustomers.component';

describe('MycustomersComponent', () => {
  let component: MycustomersComponent;
  let fixture: ComponentFixture<MycustomersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MycustomersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MycustomersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
