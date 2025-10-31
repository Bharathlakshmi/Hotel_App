import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelComp } from './hotel-comp';

describe('HotelComp', () => {
  let component: HotelComp;
  let fixture: ComponentFixture<HotelComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HotelComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HotelComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
