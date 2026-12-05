import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-page4',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './page4.html',
  styleUrl: './page4.css',
})
export class Page4 {
  result:any[]=[];

  ngOnInit(): void {
    this.fliterss();   
  }

  fliterss(){
     const user=[
    {"name":"abc", "age":20, "city":"hyd"},
    {"name":"xyz", "age":20, "city":"knl"},
    {"name":"feg", "age":34, "city":"dhone"},
  ];
  this.result=user.filter(x=>x.city==="knl")
  this.result;
  }

}
