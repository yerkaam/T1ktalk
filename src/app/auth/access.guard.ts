import {AuthService} from './auth.service';
import {inject} from '@angular/core';
import {Router} from '@angular/router';

export const canActivateAuth = () =>{
  const isLoggedIn = inject(AuthService).isAuth;
  console.log(isLoggedIn)
  if(isLoggedIn){
    return true
  }
  else{
    return inject(Router).createUrlTree(['/login'])
  }
}
