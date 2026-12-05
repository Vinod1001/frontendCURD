import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from 'express';
import { debounceTime, switchMap, Subject, BehaviorSubject } from 'rxjs';
import { Sertest } from '../service/sertest';

@Component({
  selector: 'app-allcodepast',
  imports: [],
  templateUrl: './allcodepast.html',
  styleUrl: './allcodepast.css',
})
export class Allcodepast {


  // searchresult: any[] = [];
  // isactive = false;
  // isactivate = false;
  // valuee: number = 12.453;
  // valuee1 = 'dastagiri'
  // result: any[] = [];

  // user = {
  //   parent: "abc"
  // };
  // // searchControl: any;
  // searchControl = new FormControl('');

  // employees: any[] = [];


  // constructor(private hp: HttpClient, private rt: Router, private myservice: Sertest) { }

  // ngOnInit(): void {
  //   this.gettestall();
  //   this.valuee.toFixed(2); this.fliterss5(); this.pratesh();
  //   this.addme();this.hellofb();this.hellofb2();
  //   this.febonacicSerices();
  //   this.isPalindrome();
  //   this.substring();
  //   this.evenOdd();
  //   this.assinding();

  // }
  
  // febonacicSerices() {
  //   let feb = 10;
  //   let a = 0, b = 1;
  //   console.log(a);
  //   console.log(b);
  //   for (let i = 2; i <= feb; i++) {
  //     let c = a + b;
  //     console.log(c);
  //     a = b; b = c;
  //   }
  // }

  // isPalindrome() {
  //   let str = "level2"
  //   let reversed = "";
  //   for (let i = str.length - 1; i >= 0; i--) {
  //     reversed += str[i];
  //   }
  //   console.log("revesed", reversed);

  //   if (str == reversed) {
  //     console.log("palendram is right");
  //   } else {
  //     console.log("not a palendram");
  //   }

  // }

  // substring() {
  //   let inputs = "abcd"
  //   for (let i = 0; i < inputs.length; i++) {
  //     let temp = " "
  //     for (let j = i; j < inputs.length; j++) {
  //       temp += inputs[j]
  //       console.log(temp);
  //     }
  //   }
  // }


  // evenOdd() {
  //   let numbers = [2, 3, 44, 4, 12, 10];
  //   for (let i = 0; i <= numbers.length; i++) {
  //     if (numbers[i] % 2 == 0) {
  //       console.log("even numberss=", numbers[i]);
  //     } else {
  //       console.log("oddenumber=", numbers[i]);
  //     }
  //   }
  // }

  // assinding() {
  //   let numbers = [2, 3, 44, 4, 12, 10];
  //   for (let i = 0; i <= numbers.length; i++) {
  //     for (let l = i; l < numbers.length; l++) {
  //       if (numbers[i] > numbers[l]) {
  //         let temp = numbers[i];
  //         numbers[i] = numbers[l];
  //         numbers[l] = temp

  //       }
  //     }
  //   }
  //   console.log(numbers);
  // }

  // abc(eve:any){
  //   console.log(eve.target.value)
  // }

  
  // retryCounter = 0;
  // retryapi() {
  //   this.retryCounter = 0;
  //   this.hp.get('https://fakestoreapi.com/products').pipe(
  //     tap({
  //       error: () => {
  //         this.retryCounter++
  //         console.log(`counter: ${this.retryCounter}`);
  //       }
  //     }),
  //     retry(10)
  //   ).subscribe({
  //     next: (res: any) => {
  //       console.log("api work fine", res);
  //     },
  //     error: (err: any) => {
  //       console.log("error is this", err);
  //     }
  //   });
  // }

  // changeName2() {
  //   this.rt.navigate(['/page3'])
  // }

  // add(a: number, b: number) { return a + b }
  // addme() { let re = this.add(50, 40); (re); }
  // pratesh() {
  //   let a = { id: 2, name: 'abc', palce: 'hyd' };
  //   let b = [
  //     { id: 100, name: 'a', place: 'knl' },
  //     { id: 101, name: 'b', place: 'done' },
  //     { id: 102, name: 'c', place: 'ndl' },
  //   ]
  //   console.log(b[2]);
  //   console.log(b[2].id, b[1].name);
  // }

  // fliterss() {
  //   this.hp.get('https://fakestoreapi.com/products').subscribe((res: any) => {

  //     this.result = res.map((x: any) => ({
  //       id: x.id,
  //       price: x.price,
  //       category: x.category
  //     })).
  //       filter((x: any) => x.price >= 100);
  //     this.searchresult = this.result
  //   });
  // }





  // destroy$ = new Subject<void>();

  // fliterss5() {
  //   this.hp.get('https://fakestoreapi.com/products')
  //     .pipe(
  //       takeUntil(this.destroy$)
  //     )
  //     .subscribe((res: any) => {
  //       console.log("take=>", res);
  //     });
  // }

  // ngOnDestroy() {
  //   debugger;
  //   this.destroy$.next();
  //   this.destroy$.complete();
  // }


  // fliterss5() {
  //   this.searchControl.valueChanges
  //     .pipe(
  //       debounceTime(6000),
  //       switchMap(value =>
  //         this.hp.get(`https://fakestoreapi.com/products/${value}`)
  //       )
  //     )
  //     .subscribe((res: any) => {
  //       console.log(res);
  //     });
  // }




  // isdisabled = false;
  // pdata2: any[] = []
  // getpro() {
  //   this.hp.get('https://fakestoreapi.com/products').subscribe((res: any) => {
  //     this.pdata2 = res;
  //     console.log(res);
  //     this.isdisabled = true;
  //   })
  // }




  // hellofb() {

  //   const sub = new Subject
  //   sub.next('abc');
  //   sub.subscribe(res => {
  //     console.log(res);
  //   });
  //   sub.next('xyz')
  // }

  // hellofb2() {
  //   const besub = new BehaviorSubject('intas value');
  //   besub.next('abc');
  //   besub.subscribe(res => {
  //     console.log(res);
  //   });
  //   besub.next('xyz');
  // }
  // id: any = '';
  // price: any = '';
  // category: any = ''
  // postadd() {
  //   const dody = { id: this.id, price: this.price, category: this.category };
  //   this.hp.post('https://fakestoreapi.com/products', dody).subscribe((res: any) => {
  //     alert("success");
  //     // console.log(res);
  //     this.result.push(dody);
  //   })
  // }


  // onsearch(event: any) {
  //   const value = event.target.value.toLowerCase();
  //   this.searchresult = this.result.filter((res: any) =>
  //     res.category.toLowerCase().startsWith(value)
  //   );
  // }

  // pdata: any[] = [];

  // ser = inject(Sertest);

  // gettestall() {
  //   this.ser.getall().subscribe({
  //     next: (res) => {
  //       // console.log('SUCCESS');
  //       // console.log(res);
  //     },
  //     error: (err) => {
  //       // console.log('ERROR');
  //       // console.log(err);
  //     }
  //   });
  // }
  // keyupEample(event: any) {
  //   let key = event.key;
  //   alert(key)
  // }



}
