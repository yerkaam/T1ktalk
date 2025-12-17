import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {TokenResponse} from './auth.interface';
import {catchError, tap, throwError} from 'rxjs';
import {CookieService} from 'ngx-cookie-service';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
http = inject(HttpClient);
  baseApiUrl = "https://icherniakov.ru/yt-course/auth/";
  token: string | null = null;
  refreshToken: string | null = null;
  cookieService = inject(CookieService);
  router = inject(Router);

  get isAuth(){
    if(!this.token){
      this.token = this.cookieService.get('token');
      this.refreshToken = this.cookieService.get('refresh_token');
    }
    return !!this.token;
  }
  login(payload: {username: string, password: string}) {
  const fd = new FormData();
  fd.append('username', payload.username);
  fd.append('password', payload.password);

  return this.http.post<TokenResponse>(`${this.baseApiUrl}token`, fd)
    .pipe(
    tap(val  =>{ this.saveToken(val)
    })
  )
}
    refreshAuthToken() {
      return this.http.post<TokenResponse>(`${this.baseApiUrl}refresh`,
        {refresh_token: this.refreshToken}).pipe(
          tap(res =>{
          this.saveToken(res)
          }),

          catchError(err => {
            this.logout()
            return throwError(err);
          })
      )
    }
    logout(){
    this.cookieService.deleteAll();
    this.refreshToken = null;
    this.token = null;
    this.router.navigate(['login']);
    }
    saveToken(response: TokenResponse){
      this.token = response.access_token
      this.refreshToken = response.refresh_token
      this.cookieService.set('token', this.token);
      this.cookieService.set('refresh_token', this.refreshToken);
    }
}
