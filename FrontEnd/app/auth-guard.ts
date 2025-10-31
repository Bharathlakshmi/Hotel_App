import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthSer } from './auth-ser';

export const authGuard: CanActivateFn = (route, state) => {
  
  const router=inject( Router);
  const authAuthservice=inject(AuthSer);
  const loggedIn=authAuthservice.isLoggedIn();

  //const token=localStorage.getItem('authToken');

  if(loggedIn){
    return true;
  }
  else{
    router.navigate(['/login']);
    return false;
  }
};
