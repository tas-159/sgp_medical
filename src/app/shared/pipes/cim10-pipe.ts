import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cim10',
})
export class Cim10Pipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
