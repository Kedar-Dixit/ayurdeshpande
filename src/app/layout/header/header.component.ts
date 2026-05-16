import { Component, OnInit, OnChanges, SimpleChanges, Input } from '@angular/core';
import { AuthServiceService } from 'src/auth/auth-service/auth-service.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnChanges {
  @Input() loggedInUsername: string = '';
  constructor(private AuthService: AuthServiceService) { }

  ngOnChanges(changes: SimpleChanges) {
    console.log(this.loggedInUsername);
  }

  ngOnInit(): void {
  }

  logout() {
    this.AuthService.signOut();
  }
}