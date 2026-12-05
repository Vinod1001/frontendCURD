import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appTestdirective]',
})
export class Testdirective {

  constructor(private mh:ElementRef) { }

  @HostListener('mouseenter')

  onMouse(){
    this.mh.nativeElement.style.background="red"
  }

  @HostListener('mouseleave')
  leave(){
    this.mh.nativeElement.style.background="black"
  }


  @HostListener('input',['$event'])
  onText(event:any){
    event.target.value=event.target.value.replace(/[^0-9]/g,'')
  }

}
