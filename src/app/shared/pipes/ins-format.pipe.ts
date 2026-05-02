import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ 
  name: 'insFormat',
  standalone: false
})
export class InsFormatPipe implements PipeTransform {
  transform(ins: string | undefined | null, masquer: boolean = false): string {
    if (!ins) return '';
    if (masquer) return '* ** ** ** *** *** **';
    const cleaned = ins.replace(/\s+/g, '');
    if (cleaned.length < 13) return ins;
    const s = cleaned.substring(0, 1), aa = cleaned.substring(1, 3), mm = cleaned.substring(3, 5);
    const ll = cleaned.substring(5, 7), ddd = cleaned.substring(7, 10), ccc = cleaned.substring(10, 13);
    const key = cleaned.length >= 15 ? cleaned.substring(13, 15) : '';
    return key ? `${s} ${aa} ${mm} ${ll} ${ddd} ${ccc} ${key}` : `${s} ${aa} ${mm} ${ll} ${ddd} ${ccc}`;
  }
}
