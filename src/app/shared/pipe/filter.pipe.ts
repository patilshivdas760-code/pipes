import { Pipe, PipeTransform } from '@angular/core';
import { Ifilter } from '../model/filter';

@Pipe({
  name: 'filter',
})
export class FilterPipe implements PipeTransform {
  transform(value: Ifilter[], searchval: string): Ifilter[] {
    if (!value) {
      return [];
    }
    if (!searchval) {
      return value;
    }
    return value.filter(
      (p) =>
        p.name.toLocaleLowerCase().includes(searchval.toLocaleLowerCase()) ||
        p.city.toLocaleLowerCase().includes(searchval.toLocaleLowerCase()) ||
        p.address.toLocaleLowerCase().includes(searchval.toLocaleLowerCase()),
    );
  }
}
