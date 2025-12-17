import {Component, effect, inject} from '@angular/core';
import {ProfileHeaderComponent} from '../../common-ui/profile-header/profile-header.component';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ProfileService} from '../../data/services/profile.service';
import {firstValueFrom} from 'rxjs';
import {AvatarUploadComponent} from './avatar-upload/avatar-upload.component';

@Component({
  selector: 'app-settings',
  imports: [
    ProfileHeaderComponent,
    ReactiveFormsModule,
    AvatarUploadComponent
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  fb = inject(FormBuilder)
  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: [{value: '', disabled: true}, Validators.required],
    description: [''],
    stack: ['']
  })
  profileService = inject(ProfileService);
  constructor() {
    effect(() => {
      //@ts-ignore
      this.form.patchValue({
        ...this.profileService.me(),
        //@ts-ignore
        stack: this.mergeStack(this.profileService.me()?.stack)
    })
    });
  }
  onSave(){
    this.form.markAsTouched();
    this.form.updateValueAndValidity();
    if(this.form.invalid){
      return
    }
    //@ts-ignore
    firstValueFrom(this.profileService.patchProfile({
        ...this.form.value,
        stack: this.splitStack(this.form.value.stack)
      }))
  }
  splitStack(stack: string[] | string | null | undefined): string[] {
    if(Array.isArray(stack)){
      return stack;
    }
    if(!stack){
      return []
    }
    return stack.split(',');
  }
  mergeStack(stack: string[] | null) : string{
    if(!stack){
      return ''
    }
   return stack.join(",");
  }
}
