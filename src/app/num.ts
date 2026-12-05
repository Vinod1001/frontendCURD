import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appNum]',
})
export class Num {

  constructor(public mh:ElementRef) { }

  @HostListener('input',['$event'])

  oninput(event:any){
    event.target.value=event.target.value.replace(/[^0-9]/g,'');
  }

  @HostListener('mouseenter')

  onmouserenter(){
    this.mh.nativeElement.style.background='red'
  }

  @HostListener('mouseleave')
  onmouseleave(){
    this.mh.nativeElement.style.background='white'
  }
}
