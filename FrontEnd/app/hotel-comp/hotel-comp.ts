import { Component, OnInit } from '@angular/core';
import { Hotel } from '../../Hotel.model';
import { HotelService } from '../hotel-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hotel-comp',
  imports: [CommonModule],
  templateUrl: './hotel-comp.html',
  styleUrls: ['./hotel-comp.css']
})
export class HotelComp implements OnInit {
  hotels: Hotel[] = [];
    
  constructor(private hotelService: HotelService) {}

  
  ngOnInit(): void {
    this.hotelService.getHotels().subscribe(data => { this.hotels = data; });
  }

 
}

