import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CaptchaConfigService {

  habilitado: boolean = true;

  setHabilitado(valor: boolean) {
    this.habilitado = valor;
  }
}
