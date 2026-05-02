import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AgePipe } from './pipes/age.pipe';
import { InsFormatPipe } from './pipes/ins-format.pipe';
import { Cim10Pipe } from './pipes/cim10.pipe';
import { SensitiveDataDirective } from './directives/sensitive-data.directive';

@NgModule({
  declarations: [
    AgePipe,
    InsFormatPipe,
    Cim10Pipe,
    SensitiveDataDirective
  ],
  imports: [
    CommonModule
  ],
  exports: [
    AgePipe,
    InsFormatPipe,
    Cim10Pipe,
    SensitiveDataDirective,
    CommonModule
  ]
})
export class SharedModule {}
