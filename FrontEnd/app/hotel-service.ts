import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Hotel } from '../Hotel.model';

@Injectable({
  providedIn: 'root',
})
export class HotelService {
  private baseUrl="https://localhost:7243/api/Hotel";
  constructor(private http: HttpClient) {}

  getHotels(): Observable<Hotel[]> {
   // console.debug('HotelService: fetching', this.baseUrl);
    return this.http.get<Hotel[]>(this.baseUrl);
  }

  addHotel(hotel: Hotel): Observable<Hotel> {
    
    return this.http.post<Hotel>(this.baseUrl, hotel);
  }
}