import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, switchMap, throwError } from 'rxjs';

let isRefreshing = false;

export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.token;

  const addToken = (token: string, req: HttpRequest<any>) =>
    req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });

  const refreshAndProceed = (authService: AuthService,
                             req: HttpRequest<any>,
                             next: HttpHandlerFn) => {
    if (!isRefreshing) {
      isRefreshing = true;
      return authService.refreshAuthToken().pipe(
        switchMap(res => {
          isRefreshing = false;
          return next(addToken(res.access_token, req));
        })
      );
    }
    return next(addToken(authService.token!, req));
  };

  if (!token) return next(req);

  return next(addToken(token, req)).pipe(
    catchError(error => {
      if (error.status === 403) {
        return refreshAndProceed(authService, req, next);
      }
      return throwError(() => error);
    })
  );
};
