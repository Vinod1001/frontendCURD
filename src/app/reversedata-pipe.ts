import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reversedata',
})
export class ReversedataPipe implements PipeTransform {

  transform(value:string):string{
    return 'welcome'+value
  }

}
