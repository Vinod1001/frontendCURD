import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-just',
  imports: [],
  standalone: true,
  templateUrl: './just.html',
  styleUrl: './just.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Just implements OnInit {

  @Input() user: any


  ngOnInit(): void {
    this.arrytoObject();
    this.objecttoArray();
  }

  arrytoObject() {
    let jakana = [1, 2, 3, 4]
    console.log("array is=", jakana)
    const result = Object.assign({}, jakana)
    console.log("object is=", result);
  }

  objecttoArray() {
    let jakana2 = {
      0:1,
      1:2,
      name:'abc'
    }
    console.log(jakana2);
    const result2=Object.values(jakana2);
    console.log(result2);
    
      
  }

}
