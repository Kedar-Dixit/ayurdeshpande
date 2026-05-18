import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm, NgModel } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServiceService } from '../auth-service/auth-service.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  hide: boolean = true;
  loginMode: string = 'email';
  loginFormModel: { email: string, password: any, tel: any } = { email: 'kedardixit07.kd@gmail.com', password: 'India@7667', tel: '8788071670' };
  modeChanged: boolean | Boolean = false;
  @ViewChild('emailortel', { read: NgModel }) inputModel!: NgModel;

  constructor(private Router: Router, private AuthServiceService: AuthServiceService) { }

  ngOnInit(): void {
  }

  onSubmit(loginForm: NgForm) {
    if (loginForm.valid) {
      this.AuthServiceService.signIn();
      let userData = { ...loginForm.value, isUserLoggedin: this.AuthServiceService.isUserLoggedIn };
      console.log(userData);
      let encodedString = btoa(JSON.stringify(userData))
      localStorage.setItem('loggedInUserToken', encodedString);
      // this.Router.navigate(['/main/dashboard']);
      this.Router.navigate(['/main']);
    }
  }

  setMode(val: string) {
    this.inputModel.control.patchValue('');
    this.inputModel.control.updateValueAndValidity();
    this.loginMode = val;
    this.modeChanged = new Boolean(true);
    this.loginMode == 'tel' && this.loginFormModel.email ? this.loginFormModel.email = "" : this.loginMode == 'email' && this.loginFormModel.tel ? this.loginFormModel.tel = undefined : '';
  }

  routerToRegister() {
    this.Router.navigate(['auth/register']);
  }
}