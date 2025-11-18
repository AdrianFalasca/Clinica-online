import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header.component';
import { AuthService } from '../../services/auth.service';
import { edadMayorA18Validator, edadMayorA0Validator } from '../../validators/edad.validator';
import { nombreApellidoValidator } from '../../validators/nombre-apellido.validator';
import { dniValidator } from '../../validators/dni.validator';
import { obraSocialValidator } from '../../validators/obra-social.validator';

//import { RecaptchaModule } from 'ng-recaptcha-2';
import { CaptchaPropioDirective } from '../../directivas/captcha-propio.directive'; 
import { CaptchaConfigService } from '../../services/captcha-config.service'; 


@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  imports: [ReactiveFormsModule, CommonModule, HeaderComponent, FormsModule, CaptchaPropioDirective ],
  
})
export class RegisterComponent implements OnInit {

  @Input() mostrarHeader: boolean = true;
  @Input() desdeAdmin: boolean = false;

  form!: FormGroup;
  mensaje = '';
  imagen1!: File;
  imagen2!: File;

  cargando: boolean = false;
  registroExitoso: boolean = false;

  /////
  /*captchaToken: string = '';
  siteKey: string = '6LdY5VwrAAAAAFk__WuJUdZZuM5PhwOveV-B47B7';*/

  

  
  captchaToken: string = '';
  siteKey: string = '6LdY5VwrAAAAAFk__WuJUdZZuM5PhwOveV-B47B7';

  captchaValido: boolean = false;
  captchaHabilitado: boolean = true;

  tipoSeleccionado: 'paciente' | 'especialista' | 'admin' | null = null;

  especialidadesDisponibles = ['Cardiología', 'Pediatría', 'Dermatología'];
  especialidadesSeleccionadas: string[] = [];
  nuevaEspecialidad: string = '';


  obrasSocialesDisponibles: string[] = ['OSDE', 'Swiss Medical', 'PAMI'];
  obrasSocialesSeleccionadas: string[] = [];
  nuevaObraSocial: string = '';



  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private captchaConfig: CaptchaConfigService 
  ) {}

  ngOnInit(): void {

    
    this.form = this.fb.group({
      tipo: [null, Validators.required],
      nombre: ['', [Validators.required, nombreApellidoValidator()]],
      apellido: ['', [Validators.required, nombreApellidoValidator()]],
      edad: ['', [Validators.required, edadMayorA0Validator()]],
      dni: ['', [Validators.required, dniValidator()]],
      obraSocial: ['', [obraSocialValidator()]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.form.get('tipo')?.valueChanges.subscribe(tipo => {
      if (tipo === 'admin') {
        this.form.get('obraSocial')?.reset();
      }

      this.imagen1 = undefined!;
      this.imagen2 = undefined!;
      this.especialidadesSeleccionadas = [];
      this.nuevaEspecialidad = '';

      this.obrasSocialesSeleccionadas = [];
      this.nuevaObraSocial = '';

        const edadCtrl = this.form.get('edad');
      if (edadCtrl) {
        if (tipo === 'paciente') {
          edadCtrl.setValidators([
            Validators.required,
            edadMayorA0Validator()
          ]);
        } else {
          edadCtrl.setValidators([
            Validators.required,
            edadMayorA18Validator()
          ]);
        }
        edadCtrl.updateValueAndValidity();
      }

    });
     this.captchaHabilitado = this.captchaConfig.habilitado;
  }


  elegirTipo(tipo: 'paciente' | 'especialista' | 'admin') {
    this.tipoSeleccionado = tipo;
    this.form.get('tipo')?.setValue(tipo);
  }

  /*
  onCaptchaResolved(token: string | null) {
    this.captchaToken = token ?? '';
  }*/

  onCaptchaChange(valido: boolean) {
    this.captchaValido = valido;
  }


  seleccionarArchivo(event: any, cual: number) {
    const archivo = event.target.files[0];
    if (cual === 1) this.imagen1 = archivo;
    if (cual === 2) this.imagen2 = archivo;
  }

  async register() {
    
    this.mensaje = '';
    this.cargando = true;
    this.registroExitoso = false;

    const tipo = this.form.getRawValue().tipo;


    
    if (
      this.form.invalid ||
      (tipo !== 'admin' && !this.imagen1) ||
      (tipo === 'paciente' && !this.imagen2)
    ) {
      this.mensaje = 'Todos los campos obligatorios deben estar completos.';
      this.cargando = false;
      return;
    }

    if (tipo === 'especialista' && this.especialidadesSeleccionadas.length === 0) {
      this.mensaje = 'Seleccioná al menos una especialidad.';
      this.cargando = false;
      return;
}

    if (tipo === 'paciente' && this.obrasSocialesSeleccionadas.length === 0) {
    this.mensaje = 'Seleccioná al menos una obra social.';
    this.cargando = false;
    return;
  }

    // validar CAPTCHA
    /*
    if (!this.captchaToken) {
      this.mensaje = 'Por favor completá el captcha antes de registrarte.';
      this.cargando = false;
      return;
    }*/

    // validar CAPTCHA propio
    if (this.captchaHabilitado && !this.captchaValido ) {
      this.mensaje = 'Por favor resolvé correctamente el captcha antes de registrarte.';
      this.cargando = false;
      return;
    }

    

    const datos = {
      tipo,
      nombre: this.form.value.nombre,
      apellido: this.form.value.apellido,
      edad: this.form.value.edad,
      dni: this.form.value.dni,
      email: this.form.value.email,
      password: this.form.value.password,
      obraSocial: tipo === 'paciente'? this.obrasSocialesSeleccionadas.join(', '): undefined,
      imagen1: tipo !== 'admin' ? this.imagen1 : this.imagen1,
      imagen2: tipo === 'paciente' ? this.imagen2 : undefined,
      especialidades: tipo === 'especialista' ? this.especialidadesSeleccionadas : undefined,
      creadoPorAdmin: this.desdeAdmin
    };



    const resultado = await this.authService.registrarUsuarioCompleto(datos);

    this.mensaje = resultado.exito
      ? resultado.mensaje + ' Por favor, confirmá tu correo antes de iniciar sesión.'
      : resultado.mensaje;

    this.registroExitoso = resultado.exito;
    this.cargando = false;
  }

  irA(ruta: string) {
    this.router.navigate([ruta]);
  }

  volverAElegirTipo() {
    this.tipoSeleccionado = null;
    this.form.reset();
    this.imagen1 = undefined!;
    this.imagen2 = undefined!;
  }

  toggleEspecialidad(esp: string, event: any) {
    if (event.target.checked) {
      this.especialidadesSeleccionadas.push(esp);
    } else {
      this.especialidadesSeleccionadas = this.especialidadesSeleccionadas.filter(e => e !== esp);
    }
  }

  agregarEspecialidadManual() {
    const esp = this.nuevaEspecialidad.trim();
    if (esp && !this.especialidadesDisponibles.includes(esp)) {
      this.especialidadesDisponibles.push(esp);
    }
    this.nuevaEspecialidad = '';
  }

    toggleObraSocial(obra: string, event: any) {
    if (event.target.checked) {
      this.obrasSocialesSeleccionadas.push(obra);
    } else {
      this.obrasSocialesSeleccionadas =
        this.obrasSocialesSeleccionadas.filter(o => o !== obra);
    }
  }

  agregarObraSocialManual() {
    const obra = this.nuevaObraSocial.trim();
    if (obra && !this.obrasSocialesDisponibles.includes(obra)) {
      this.obrasSocialesDisponibles.push(obra);
    }
    this.nuevaObraSocial = '';
  }



}
