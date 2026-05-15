import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from 'src/auth/auth-service/auth-service.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  loggedInUserToken: any;
  loggedIn: boolean = false;

  constructor(private AuthService: AuthServiceService) { }

  ngOnInit(): void {
    this.AuthService.userLoggedInStatus.subscribe((val: boolean) => {
      this.loggedIn = val;
    })
  }
}