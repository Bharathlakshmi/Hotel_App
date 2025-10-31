import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddHotelComp } from './add-hotel-comp';

describe('AddHotelComp', () => {
  let component: AddHotelComp;
  let fixture: ComponentFixture<AddHotelComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddHotelComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddHotelComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
