import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalHomeworkComponent } from './modal-homework.component';

describe('ModalHomeworkComponent', () => {
  let component: ModalHomeworkComponent;
  let fixture: ComponentFixture<ModalHomeworkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalHomeworkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalHomeworkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
