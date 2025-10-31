import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  const Token = localStorage.getItem('authtoken');

  const authReq = Token ? req.clone({
    setHeaders: {
      Authorization: `Bearer ${Token}`
    }
  }) : req;

  return next(authReq);
};
