import { Component } from '@angular/core';
import { MatDrawerMode } from '@angular/material/sidenav';
import { AuthServiceService } from 'src/auth/auth-service/auth-service.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ayurdeshpande';
  mode: MatDrawerMode = 'side';
  loggedIn: boolean = false;
  loggedInUsername: string = '';

  constructor(private AuthService: AuthServiceService) { }

  ngOnInit() {
    this.AuthService.userLoggedInStatus.subscribe((loggedInUserObj: { userLoginStatus: boolean, username: string }) => {
      this.loggedIn = loggedInUserObj.userLoginStatus;
      this.loggedInUsername = loggedInUserObj.username;
    })
  }
}
