import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-page1',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  standalone: true,
  templateUrl: './page1.html',
  styleUrl: './page1.css',
})
export class Page1 {

  regesterform: FormGroup;
  constructor(public fb: FormBuilder, private router: Router) {
    console.log("thiscurrect ccode");
    this.regesterform = this.fb.group({
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      otp: ['']
    });
  }



  submit() {

    if (this.regesterform.value.otp != '1234') {
      alert('Invalid OTP');
      return;

    }

    localStorage.setItem('page1', JSON.stringify(this.regesterform.value));

    this.router.navigate(['/page2']);
  }

}
