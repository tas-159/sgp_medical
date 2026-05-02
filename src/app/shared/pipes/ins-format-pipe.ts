import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'insFormat',
})
export class InsFormatPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
