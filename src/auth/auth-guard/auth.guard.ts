import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanLoad, Route, Router, RouterStateSnapshot, UrlSegment, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthServiceService } from '../auth-service/auth-service.service'

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanLoad {

  constructor(private AuthServiceService: AuthServiceService, private Router: Router) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree>
    | boolean | UrlTree { // the below commented logic should be used when apis are ready, this ongoing canActivate logic needs to be removed
    if (localStorage.getItem('loggedInUserToken')) {
      let loggedInUserToken: any = localStorage.getItem('loggedInUserToken');
      loggedInUserToken = JSON.parse(atob(loggedInUserToken));
      if (loggedInUserToken.isUserLoggedin) {
        this.AuthServiceService.SetLoggedInUserStatus({ username: loggedInUserToken.email, userLoginStatus: loggedInUserToken.isUserLoggedin });
        return true;
      } else {
        this.Router.navigate(['/auth/login']);
        return false
      }
    }
    this.Router.navigate(['/auth/login']);
    return false;
  }

  // below is the final canActivate code only needs to implement logic in getLoggedInUser method of Auth service
  // canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree>
  //   | boolean | UrlTree {
  //   try {
  //     let loggedInUserToken = this.AuthServiceService.GetLoggedInUserTokenLocalStorage();
  //     this.AuthServiceService.getLoggedInUser(loggedInUserToken.username, loggedInUserToken.uniqueId).subscribe((data: any) => {
  //       if (data.isUserAuthenticated) {
  // this.AuthServiceService.SetLoggedInUserStatus({userLoginStatus:data.isUserAuthenticated, username:loggedInUserToken.username});
  //         return true;
  //       } else {
  //         localStorage.removeItem('loggedInUserToken');
  //         this.Router.navigate(['/auth/login']);
  //         return false;
  //       }
  //     })
  //   } catch {
  //     if (localStorage.getItem('loggedInUserToken') !== null) {
  //       localStorage.removeItem('loggedInUserToken')
  //     }
  //   }
  //   this.Router.navigate(['/auth/login']);
  //   return false
  // }

  canLoad(route: Route, segments: UrlSegment[]): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    try {
      let loggedInUserToken = this.AuthServiceService.GetLoggedInUserTokenLocalStorage();
      if (loggedInUserToken.isUserLoggedin === true) {
        return true;
      } else {
        localStorage.removeItem('loggedInUserToken');
        this.Router.navigate(['/auth/login']);
        return false;
      }
    } catch {
      if (localStorage.getItem('loggedInUserToken') !== null) {
        localStorage.removeItem('loggedInUserToken');
      }
    }
    this.Router.navigate(['/auth/login']);
    return false;
  }
}     