import { Directive, ElementRef, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appPerfilUsuarioBorde]',
  standalone: true
})
export class PerfilUsuarioBordeDirective implements OnChanges {

  @Input('appPerfilUsuarioBorde') tipo: string = '';

  constructor(private el: ElementRef) {}

  ngOnChanges(changes: SimpleChanges): void {
    this.aplicarBorde();
  }

  aplicarBorde() {
    const element = this.el.nativeElement;

    let color = '';

    switch (this.tipo.toLowerCase()) {
      case 'admin':
        color = '#ffd900a5'; 
        break;
      case 'especialista':
        color = '#0801c6ff'; 
        break;
      case 'paciente':
        color = '#00ff3cca'; 
        break;
    }

    element.style.border = `3px solid ${color}`;
    element.style.borderRadius = '50%';
  }
}
