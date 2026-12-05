import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page2',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './page2.html',
  styleUrl: './page2.css',
})
export class Page2 implements OnInit, OnChanges {
  secoderective: FormGroup;

  @Input() user: Function | undefined;
  constructor(private fb: FormBuilder, private router: Router) {
    this.secoderective = this.fb.group({
      name: ['', Validators.required],
      pan: ['', [
        Validators.required,
        Validators.pattern('^[A-Za-z0-9]{10}$')
      ]],
      dob: ['', Validators.required]
    });
  }

  ngOnChanges() {
    console.log('ngOnChanges called');
    console.log('changed');
  }

  ngOnInit(): void {
    console.log('oninit called');

  }

  // submit() {

  //   localStorage.setItem('page2', JSON.stringify(this.secoderective.value));

  //   this.router.navigate(['/page3']);
  // }

  // page1Data = JSON.parse(localStorage.getItem('page1') || '{}');




}
