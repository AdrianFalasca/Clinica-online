import {Directive,ElementRef,EventEmitter,OnInit,Output,Renderer2} from '@angular/core';

@Directive({
  selector: '[appCaptchaPropio]',
  standalone: true
})
export class CaptchaPropioDirective implements OnInit {

  @Output() validoChange = new EventEmitter<boolean>();

  private inputElem!: HTMLInputElement;
  private mensajeElem!: HTMLElement;
  private canvasElem!: HTMLCanvasElement;

  private codigo!: string; 

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.crearEstructuraVisual();
    this.generarNuevoDesafio();
  }

  private crearEstructuraVisual() {
    const host = this.el.nativeElement as HTMLElement;

    const contenedor = this.renderer.createElement('div');
    this.renderer.addClass(contenedor, 'captcha-propio-container');

    this.canvasElem = this.renderer.createElement('canvas');
    this.canvasElem.width = 180;
    this.canvasElem.height = 60;
    this.renderer.addClass(this.canvasElem, 'captcha-canvas');

    this.inputElem = this.renderer.createElement('input');
    this.renderer.setAttribute(this.inputElem, 'type', 'text');
    this.renderer.addClass(this.inputElem, 'form-control');
    this.renderer.addClass(this.inputElem, 'captcha-input');
    this.renderer.setAttribute(this.inputElem, 'placeholder', 'Escribí el texto de la imagen');

    const botonValidar = this.renderer.createElement('button');
    this.renderer.setAttribute(botonValidar, 'type', 'button');
    this.renderer.addClass(botonValidar, 'btn');
    this.renderer.addClass(botonValidar, 'btn-primary');
    this.renderer.addClass(botonValidar, 'btn-sm');
    this.renderer.addClass(botonValidar, 'ms-2');
    const textoValidar = this.renderer.createText('Validar');
    this.renderer.appendChild(botonValidar, textoValidar);

    const botonRefrescar = this.renderer.createElement('button');
    this.renderer.setAttribute(botonRefrescar, 'type', 'button'); 
    this.renderer.addClass(botonRefrescar, 'btn');
    this.renderer.addClass(botonRefrescar, 'btn-outline-light');
    this.renderer.addClass(botonRefrescar, 'btn-sm');
    this.renderer.addClass(botonRefrescar, 'ms-2');
    const textoBtn = this.renderer.createText('Cambiar imagen');
    this.renderer.appendChild(botonRefrescar, textoBtn);

    this.mensajeElem = this.renderer.createElement('div');
    this.renderer.addClass(this.mensajeElem, 'captcha-mensaje');
    this.renderer.addClass(this.mensajeElem, 'small');
    this.renderer.addClass(this.mensajeElem, 'mt-1');

    const filaInput = this.renderer.createElement('div');
    this.renderer.addClass(filaInput, 'd-flex');
    this.renderer.addClass(filaInput, 'align-items-center');
    this.renderer.addClass(filaInput, 'mt-2');

    this.renderer.appendChild(filaInput, this.inputElem);
    this.renderer.appendChild(filaInput, botonValidar);
    this.renderer.appendChild(filaInput, botonRefrescar);

    this.renderer.appendChild(contenedor, this.canvasElem);
    this.renderer.appendChild(contenedor, filaInput);
    this.renderer.appendChild(contenedor, this.mensajeElem);

    this.renderer.appendChild(host, contenedor);

    // Eventos

    this.renderer.listen(this.inputElem, 'input', () => {
      this.mostrarMensaje('', false, false);
      this.validoChange.emit(false);
    });

    this.renderer.listen(botonValidar, 'click', () => {
      this.validarRespuesta();
    });

    this.renderer.listen(botonRefrescar, 'click', () => {
      this.generarNuevoDesafio();
    });
  }

  private generarNuevoDesafio() {
    this.inputElem.value = '';
    this.mostrarMensaje('', false, false);
    this.validoChange.emit(false);

    this.codigo = this.generarCodigoAleatorio(5); 
    this.dibujarCaptchaEnCanvas();
  }

  private generarCodigoAleatorio(longitud: number): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; 
    let result = '';
    for (let i = 0; i < longitud; i++) {
      const idx = Math.floor(Math.random() * chars.length);
      result += chars[idx];
    }
    return result;
  }

  private dibujarCaptchaEnCanvas() {
    const ctx = this.canvasElem.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, this.canvasElem.width, this.canvasElem.height);
    ctx.fillStyle = '#1b3b5f';
    ctx.fillRect(0, 0, this.canvasElem.width, this.canvasElem.height);

    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(255,255,255,${0.3 + Math.random() * 0.5})`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * this.canvasElem.width, Math.random() * this.canvasElem.height);
      ctx.lineTo(Math.random() * this.canvasElem.width, Math.random() * this.canvasElem.height);
      ctx.stroke();
    }

    ctx.font = '32px monospace';
    ctx.textBaseline = 'middle';
    const step = this.canvasElem.width / (this.codigo.length + 1);

    for (let i = 0; i < this.codigo.length; i++) {
      const ch = this.codigo[i];
      const x = step * (i + 1);
      const y = this.canvasElem.height / 2 + (Math.random() * 10 - 5);

      ctx.save();
      const angle = (Math.random() * 0.4 - 0.2); 
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(ch, -10, 0);
      ctx.restore();
    }
  }

  private validarRespuesta() {
    const valor = this.inputElem.value.trim().toUpperCase();
    if (valor === '') {
      this.mostrarMensaje('Ingresá el texto de la imagen antes de validar.', false, true);
      this.validoChange.emit(false);
      return;
    }

    if (valor === this.codigo.toUpperCase()) {
      this.mostrarMensaje('✅ Captcha correcto', true, false);
      this.validoChange.emit(true);
    } else {
      this.mostrarMensaje('❌ Texto incorrecto', false, true);
      this.validoChange.emit(false);
    }
  }

  private mostrarMensaje(texto: string, esOk: boolean, esError: boolean) {
    this.renderer.setProperty(this.mensajeElem, 'innerText', texto);

    this.removerClase(this.mensajeElem, 'text-success');
    this.removerClase(this.mensajeElem, 'text-danger');

    if (esOk) {
      this.renderer.addClass(this.mensajeElem, 'text-success');
    }
    if (esError) {
      this.renderer.addClass(this.mensajeElem, 'text-danger');
    }
  }

  private removerClase(elem: HTMLElement, clase: string) {
    if (elem.classList.contains(clase)) {
      this.renderer.removeClass(elem, clase);
    }
  }
}
