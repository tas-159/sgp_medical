import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ 
  name: 'age', 
  pure: true,
  standalone: false
})
export class AgePipe implements PipeTransform {
  transform(value: Date | string | undefined | null): number {
    if (!value) return 0;
    const dob = new Date(value);
    if (isNaN(dob.getTime())) return 0;
    const today = new Date();
    let computedAge = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) computedAge--;
    return computedAge < 0 ? 0 : computedAge;
  }
}
