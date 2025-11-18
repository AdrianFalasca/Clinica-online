import { Directive, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appHoverFila]',
  standalone: true
})
export class HoverFilaDirective {

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter')
  onEnter() {
    const celdas: NodeListOf<HTMLElement> = this.el.nativeElement.querySelectorAll('td');

    celdas.forEach((td) => {
      this.renderer.setStyle(td, 'background-color', '#021f4fff'); 
    });
  }

  @HostListener('mouseleave')
  onLeave() {
    const celdas: NodeListOf<HTMLElement> = this.el.nativeElement.querySelectorAll('td');

    celdas.forEach((td) => {
      this.renderer.removeStyle(td, 'background-color');
    });
  }
}
