import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
  isUserLoggedIn: boolean = false;
  private _userLoggedInStatus = new BehaviorSubject<{ username: string, userLoginStatus: boolean }>({ username: '', userLoginStatus: false })
  public userLoggedInStatus: Observable<{ username: string, userLoginStatus: boolean }> = this._userLoggedInStatus.asObservable();
  constructor(private router: Router) { }
  signIn() {
    this.isUserLoggedIn = true;
  }

  signOut() {
    this.isUserLoggedIn = false;
    if (localStorage.getItem('loggedInUserToken')) {
      localStorage.removeItem('loggedInUserToken');
    }
    this.SetLoggedInUserStatus({username: '', userLoginStatus: false});
    this.router.navigate(['/auth/login']);
  }

  SetLoggedInUserStatus(data: { username: string, userLoginStatus: boolean }) {
    this._userLoggedInStatus.next(data);
  }

  GetLoggedInUserTokenLocalStorage() {
    let loggedInUserToken: any = localStorage.getItem('loggedInUserToken');
    return loggedInUserToken = JSON.parse(atob(loggedInUserToken));
  }

  getLoggedInUser(username: string, uniqueId: number): Observable<any> {
    return new Observable();
  }
}
