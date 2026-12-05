import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-page3',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './page3.html',
  styleUrl: './page3.css',
})
export class Page3  {
  threeform!: FormGroup;

  constructor(private fb: FormBuilder) {

    this.threeform = this.fb.group({
      users: this.fb.array([])
    });

    this.addUser();
    this.addUser();
    this.addUser();
  }

  get users(): FormArray {
    return this.threeform.get('users') as FormArray;
  }

  addUser() {

    const group = this.fb.group({

      firstName: ['', Validators.required],

      lastName: ['', Validators.required],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      mobile: ['', Validators.required]

    });

    this.users.push(group);
  }

  submit() {
    console.log(this.threeform.value);
  }

  

  fromeworks = ["angular", "dotNet", "react"];


  contrys = [
    { id: 1, name: 'india' },
    { id: 2, name: 'use' },
    { id: 2, name: 'nipal' }
  ];
  selectedcontry = '';

  listt = [
    {name:"abc",checked:false},
    {name:"def",checked:false},
      {name:"ghi",checked:false},
       {name:"jk",checked:false},
  ];
  listtindex = 0;
  selectbox() {
    if (this.listtindex < this.listt.length) {
      this.listt[this.listtindex].checked = true;
      this.listtindex++;
    }
  }
  unselectbox() {
    if (this.listtindex > 0){
      this.listtindex--;
      this.listt[this.listtindex].checked=false;
    }
  }


}
