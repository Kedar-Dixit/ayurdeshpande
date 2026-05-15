import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Router } from '@angular/router';

export const passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (!password || !confirmPassword || confirmPassword.disabled) {
    return null;
  }

  if (password.value !== confirmPassword.value) {
    confirmPassword.setErrors({ ...confirmPassword.errors, passwordMismatch: true });
    return { passwordMismatch: true };
  } else {
    const passwordMismatch = confirmPassword.errors?.['passwordMismatch'];
    if (passwordMismatch) {
      delete confirmPassword.errors['passwordMismatch'];
      confirmPassword.setErrors(Object.keys(confirmPassword.errors).length ? confirmPassword.errors : null);
    }
    return null;
  }
};

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  passwordInputType: boolean = true;
  confirmPasswordInputType: boolean = true;
  answerInputType: boolean = true;
  backgroundColorName: string = "";
  securityQuestions: string[] = [
    'What is your mother\'s maiden name?',
    'What was the name of your first pet?',
    'What was the name of your first school?',
    'In what city were you born?',
    'What is your favorite book?'
  ];

  constructor(private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    this.initForm();
    this.registerForm.get('basicInformation.password')?.statusChanges.subscribe((val: string) => {
      const control = this.registerForm.get('basicInformation.confirmPassword');
      if (val === 'VALID') {
        control?.enable();
      } else {
        control?.disable();
      }
    })

    this.registerForm.get('basicInformation.securityQuestion')?.statusChanges.subscribe((val: string) => {
      const control = this.registerForm.get('basicInformation.securityAnswer');
      if (val === 'VALID') {
        control?.enable();
      } else {
        control?.disable();
      }
    })
  }

  initForm() {
    this.registerForm = this.fb.group({
      basicInformation: this.fb.group({
        fullName: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
        mobileNumber: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(10)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(10), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).*$/)]],
        confirmPassword: [{ value: '', disabled: true }, [Validators.required, Validators.minLength(10), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).*$/)]],
        securityQuestion: ['', [Validators.required]],
        securityAnswer: [{ value: '', disabled: true }, [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]]
      }, { validators: passwordMatchValidator }),
      professionalInformation: this.fb.group({
        qualification: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
        specialization: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
        clinicName: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
        clinicAddress: ['', [Validators.required]]
      })
    })
  }

  get basicInformation() {
    return this.registerForm.get('basicInformation') as FormGroup;
  }

  get professionalInformation() {
    return this.registerForm.get('professionalInformation') as FormGroup;
  }

  onSubmit() {
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
    }
  }

  goBack() {
    this.router.navigate(['auth/login']);
  }
}
