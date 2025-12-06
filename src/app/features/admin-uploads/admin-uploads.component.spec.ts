import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminUploadsComponent } from './admin-uploads.component';

describe('AdminUploadsComponent', () => {
  let component: AdminUploadsComponent;
  let fixture: ComponentFixture<AdminUploadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminUploadsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminUploadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
