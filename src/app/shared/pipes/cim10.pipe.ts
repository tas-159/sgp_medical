import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ 
  name: 'cim10',
  standalone: false
})
export class Cim10Pipe implements PipeTransform {
  private readonly MAPPING: Record<string, string> = {
    'J44': 'Bronchopneumopathie', 'I10': 'Hypertension', 'I20': 'Angine',
    'I21': 'Infarctus', 'E10': 'Diabète T1', 'E11': 'Diabète T2',
    'F32': 'Épisode dépressif', 'F41': 'Troubles anxieux'
  };
  transform(code: string | undefined | null): string {
    if (!code) return '';
    const libelle = this.MAPPING[code.toUpperCase()];
    return libelle ? libelle : code;
  }
}
