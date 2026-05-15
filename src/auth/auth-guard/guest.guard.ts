import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, Route, CanActivate, CanLoad, RouterStateSnapshot, UrlSegment, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthServiceService } from '../auth-service/auth-service.service';

@Injectable({
  providedIn: 'root'
})
export class GuestGuard implements CanActivate {

  constructor(private AuthServiceService: AuthServiceService, private Router: Router) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    try {
      let loggedInUserToken = this.AuthServiceService.GetLoggedInUserTokenLocalStorage();
      if (loggedInUserToken.isUserLoggedin === true) {
        // this.Router.navigate(['/main/dashboard']);
        this.Router.navigate(['/main']);
        return false;
      } else {
        if (localStorage.getItem('loggedInUserToken') !== null) {
          localStorage.removeItem('loggedInUserToken')
        }
        return true;
      }
    } catch {
      return true;
    }
  }

  canLoad(route: Route, segments: UrlSegment[]): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if (!localStorage.getItem('loggedInUserToken')) {
      return true;
    }
    // this.Router.navigate(['/main/dashboard']);
    this.Router.navigate(['/main']);
    return false;
  }
}