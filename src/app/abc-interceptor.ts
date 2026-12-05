import { HttpInterceptorFn } from '@angular/common/http';

export const abcInterceptor: HttpInterceptorFn = (req, next) => {
  const checkes=req.clone({
    setHeaders:{
      authkay:'request-key'
    }
  });
  (checkes.headers.get('authkay'));
  return next(checkes);
};
