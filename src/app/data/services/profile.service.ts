import {inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Profile} from '../interfaces/profile.interface';
import {Pageble} from '../interfaces/pageble.interface';
import {map, single, tap} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  http= inject(HttpClient);
  baseApiUrl = "https://icherniakov.ru/yt-course/";
  me = signal<Profile | null>(null)
  getTestAccount(){
    return this.http.get<Profile[]>(`${this.baseApiUrl}account/test_accounts`);
  }
  getMe(){
    return this.http.get<Profile>(`${this.baseApiUrl}account/me`).pipe(
      tap(res => this.me.set(res))
    )
  }
  getSubscribers(subsAmount=3){
    return this.http.get<Pageble<Profile>>(`${this.baseApiUrl}account/subscribers/`)
      .pipe(
        map(res =>  res.items.slice(0,subsAmount))
      )
  }
  getAccount(id:string){
    return this.http.get<Profile>(`${this.baseApiUrl}account/${id}`)
  }
  patchProfile(profile: Partial<Profile>){
    return this.http.patch(`${this.baseApiUrl}account/me`, profile)
  }
}
