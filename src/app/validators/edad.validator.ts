import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function edadMayorA18Validator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;

    if (valor === null || valor === '') return null;

    if (isNaN(valor) || valor < 18) {
      return { edadInvalida: 'La edad debe ser mayor o igual a 18 años' };
    }

    return null;
  };
}

export function edadMayorA0Validator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;

    if (valor === null || valor === '') return null;

    if (isNaN(valor) || valor < 0) {
      return { edadInvalida: 'La edad debe ser mayor o igual a 0 años' };
    }

    return null;
  };
}

