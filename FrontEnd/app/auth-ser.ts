import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class AuthSer {
  private url="https://localhost:7243/api";

  constructor(private http: HttpClient) {

  }

  login(email:string,password:string):Observable<{token:string,role:string}>{
    return this.http.post<{token:string,role:string}>(`${this.url}/Token`,{email,password})
      .pipe(
        tap(response=>{
          localStorage.setItem('authtoken',response.token);
          localStorage.setItem('role',response.role);
        }
      )
    );
  }

 isLoggedIn(): boolean {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    return !!localStorage.getItem('authtoken');
  }
  return false;
}

 getRole(){
    return localStorage.getItem('role');
  }
  isAdmin():boolean{
    return this.getRole() === 'admin';
  }
  
  
}
