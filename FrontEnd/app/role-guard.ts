import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthSer } from './auth-ser';

export const roleGuard: CanActivateFn = (route, state) => {
    const router=inject(Router);
  const authService=inject(AuthSer);

  const expectedRole=route.data['role'];
  const userRole=authService.getRole();

  if(authService.isLoggedIn() && userRole==expectedRole){
    return true;
  }else{
    router.navigate(['/unauthoized']);
    return false;
  }
};
