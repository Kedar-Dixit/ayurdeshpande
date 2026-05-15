import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
  isUserLoggedIn: boolean = false;
  private _userLoggedInStatus = new BehaviorSubject<boolean>(false)
  public userLoggedInStatus: Observable<boolean> = this._userLoggedInStatus.asObservable();

  signIn() {
    this.isUserLoggedIn = true;
  }

  signOut() {
    this.isUserLoggedIn = false;
  }

  SetLoggedInUserStatus(userLoginStatus: boolean) {
    this._userLoggedInStatus.next(userLoginStatus);
  }

  GetLoggedInUserTokenLocalStorage() {
    let loggedInUserToken: any = localStorage.getItem('loggedInUserToken');
    return loggedInUserToken = JSON.parse(atob(loggedInUserToken));
  }

  getLoggedInUser(username: string, uniqueId: number): Observable<any> {
    return new Observable();
  }
}
