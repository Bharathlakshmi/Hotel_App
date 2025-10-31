import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Hotel } from '../../Hotel.model';
import { HotelService } from '../hotel-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-hotel-comp',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-hotel-comp.html',
  styleUrl: './add-hotel-comp.css',
})
export class AddHotelComp {
     hotel: Hotel={
       hotelId:0,
       name:'',
       location:'',
       rating:0,
       establishedDate: new Date()
     };

     constructor(private service: HotelService, private router: Router) {}

      addHotel() {
        this.service.addHotel(this.hotel).subscribe(() => {
          alert('Hotel added successfully');
          this.router.navigate(['/hotels']);
        });
      }
}
