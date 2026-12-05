import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Route, Router, RouterOutlet } from '@angular/router';
import {
  BehaviorSubject, catchError, concatMap, debounceTime,
  forkJoin, from, map, mergeMap, Observable, of, pipe, retry, Subject, switchMap,
  takeUntil,
  tap
} from 'rxjs';
import { Num } from './num';
import { NewTest } from './test/new-test/new-test';
import { Sertest } from './service/sertest';
import { Just } from './just/just';
import { Page3 } from './pages/page3/page3';
import { ReversedataPipe } from './reversedata-pipe';
import { Testdirective } from './testdirective';
import { MatButtonModule } from '@angular/material/button';
import { log } from 'node:console';
import { deprecate } from 'node:util';





@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule, Num, NewTest, Page3, Just,
    ReactiveFormsModule, ReversedataPipe, Testdirective, MatButtonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App implements OnInit {

  employees: any[] = [];
  loding = true;
  ischeck = false;



  constructor(private hp: HttpClient, private rt: Router, private myservice: Sertest, private cr: ChangeDetectorRef) { }


  ngOnInit(): void {
    // this.getall();
    // this.programs1();
    this.programs5();

  }

  trackById(index: any, item: any) {
    return item.ids
  }


  programs1() {
    var stringname = "madam";
    var reversename = "";
    for (let i = stringname.length - 1; i >= 0; i--) {
      reversename += stringname[i];
    }
    console.log("reversename=" + reversename);
    if (stringname == reversename) {
      console.log("pilendram");
    }
    else {
      console.log("not a pilendram");
    }
  }

  programs2() {
    var numbers: any = [2, 1, 3, 2, 4, 2, 6, 2, 3, 11];
    for (let i = 0; i < numbers.length; i++) {
      for (let j = i + 1; j < numbers.length; j++) {
        if (numbers[i] == numbers[j]) {
          var temp = numbers[i]
          numbers[i] = numbers[j]
          numbers[j] = temp
          // console.log("duplaces",numbers[i]);

        }
      }
    }
    console.log("revsersnumbers=", numbers);
  }


  programs3() {
    var stringname: any = "abcd";
    var substring: any = "";
    for (let i = 0; i < stringname.length; i++) {
      // substring = " ";
      for (let j = i; j < stringname.length; j++) {
        substring += stringname[j];
        console.log("substring", substring);
      }
    }
  }
  programs4() {
    var num1 = 0;
    var num2 = 1;
    var num3 = 10;
    console.log(num1);
    console.log(num2);
    for (let i = 2; i < num3; i++) {
      const num4 = num1 + num2;
      console.log(num4);
      num1 = num2;
      num2 = num4;
    }
  }

  programs5() {
    var input = "saroja";
    var duplacts = "";
    var removeduplacts = "";
    for (let i = 0; i < input.length; i++) {
      if (removeduplacts.includes(input[i])) {
        duplacts += input[i]
        console.log("duplacts", duplacts);
      }
      else {
        removeduplacts += input[i]

        sdfdfsdf
        adsfsdfsdf;
        console.log("removeduplacts", removeduplacts);




        jlkjld

        jksjdfhkdsj
      }
    }

  }

  getall() {
    this.loding = false;
    this.myservice.getEmployees().subscribe((res: any) => {
      this.employees = [...res];
      this.cr.detectChanges();
    });
  }

  employee = { ids: '', name: '', salary: '' };

  save() {
    this.myservice.addEmployee(this.employee).subscribe((res: any) => {
      this.employee = { ids: '', name: '', salary: '' }
      this.getall();
    });
  }
  edit(item: any) {
    this.employee = {
      ids: item.ids,
      name: item.name,
      salary: item.salary
    }
    this.ischeck = true;
  }

  update() {
    this.ischeck = true;
    this.myservice.updateEmployee(this.employee.ids, this.employee).subscribe({
      next: (res: any) => {
        res;
        this.employee = { ids: '', name: '', salary: '' }
        this.getall();
      },
    });
  }

  delete(id: any) {
    this.myservice.deleteEmployee(id).subscribe({
      next: () => {
        this.employees = this.employees.filter(x => x.id !== id)
        this.getall();
      },
      error: (err) => {
        console.log("Status:", err.status);
        console.log("Error:", err.error);
      }
    });
  }
}
