import {Component, inject, signal} from '@angular/core';
import {ProfileCardComponent} from '../../common-ui/profile-card/profile-card.component';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../../auth/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [
    ProfileCardComponent,
    ReactiveFormsModule
  ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  authService = inject(AuthService);
  router = inject(Router);
  form = new FormGroup({
    username: new FormControl(null , Validators.required),
    password: new FormControl(null , Validators.required),
  })
  isPasswordVisible = signal<boolean>(false);
  onSubmit(event: Event) {
  if(this.form.valid){
    //@ts-ignore
    this.authService.login(this.form.value).subscribe(res =>{
      this.router.navigate(['']);
    })

  }
  }
}
