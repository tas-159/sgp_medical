import { Directive } from '@angular/core';

@Directive({
  selector: '[appSensitiveData]',
})
export class SensitiveData {
  constructor() {}
}
