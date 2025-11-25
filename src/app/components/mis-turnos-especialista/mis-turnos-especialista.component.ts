import { Component, OnInit } from '@angular/core';
import { TurnosService } from '../../services/turnos.service';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';
import { HeaderComponent } from "../header/header.component";
import { NgFor, NgIf, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormatearFechaPipe } from '../../pipes/formatear-fecha.pipe';
import { FiltrarTurnosEspecialistaPipe } from '../../pipes/filtrar-turnos-especialista';
import { ColorEstadosTurnoDirective } from '../../directivas/color-estados-turno.directive';
import { HoverFilaDirective } from '../../directivas/hover-fila.directive';


@Component({
  selector: 'app-mis-turnos-especialista',
  standalone: true,
  templateUrl: './mis-turnos-especialista.component.html',
  styleUrls: ['./mis-turnos-especialista.component.css'],
  imports: [HeaderComponent, NgFor, NgIf, FormsModule, FormatearFechaPipe, FiltrarTurnosEspecialistaPipe, UpperCasePipe, ColorEstadosTurnoDirective, HoverFilaDirective]
})
export class MisTurnosEspecialistaComponent implements OnInit {
  turnos: any[] = [];
  userEmail: string | null = null;
  cargando = true;
  filtro: string = '';


  constructor(private turnosService: TurnosService, private authService: AuthService) {}

  async ngOnInit() {
  this.cargando = true;
  
  try {
    this.userEmail = await this.authService.obtenerUsuarioActual();

    if (this.userEmail) {
      await this.cargarTurnos();
    }
  } catch (error) {
    console.error( error);
  } finally {
    this.cargando = false; 
  }
}



  async aceptarTurno(turno: any) {
    const { isConfirmed } = await Swal.fire({
      title: '¿Aceptar turno?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí',
      cancelButtonText: 'No'
    });

    if (!isConfirmed) return;

    await this.turnosService.actualizarEstadoTurno(turno.id, 'aceptado');
    Swal.fire('Turno aceptado', '', 'success');
    this.ngOnInit();
  }

  async rechazarTurno(turno: any) {
    let { value: motivo } = await Swal.fire({
      title: 'Motivo de rechazo',
      input: 'text',
      inputPlaceholder: 'Escribí el motivo',
      showCancelButton: true
    });

    if (!motivo) return;
    motivo = 'Especialista rechazó el turno: ' + motivo;

    await this.turnosService.rechazarTurno(turno.id, motivo);
    Swal.fire('Turno rechazado', '', 'info');
    this.ngOnInit();
  }

async finalizarTurno(turno: any) {
  const { value: formValues } = await Swal.fire({
    title: 'Reseña del Especialista',
    html: `
      <textarea id="reina" class="swal2-textarea" placeholder="Reseña del Especialista…">Paciente </textarea>
      <h3 style="margin-top:1rem;">Diagnóstico</h3>
      <textarea id="diag" class="swal2-textarea" placeholder="Diagnóstico (obligatorio)"></textarea>
      <h3 style="margin-top:1.5rem;">Historia Clínica</h3>
      <input id="hc-altura" class="swal2-input" placeholder="Altura (ej. 1.70)" type="number" step="0.01">
      <input id="hc-peso" class="swal2-input" placeholder="Peso (kg)" type="number" step="0.1">
      <input id="hc-temperatura" class="swal2-input" placeholder="Temperatura (°C)" type="number" step="0.1">
      <input id="hc-presion" class="swal2-input" placeholder="Presión (ej. 120/80)">

      <hr>
      <h3 style="margin-top:1rem;">Datos adicionales</h3>

      <!-- 1) RANGO 0-100 -->
      <input id="clave_rango" class="swal2-input" placeholder="Ej: Nivel de dolor">
      <input id="dd-rango" type="range" min="0" max="100" value="50" class="swal2-range" style="width:90%;">
      <div id="dd-rango-valor" style="text-align:right; font-size:0.9rem; margin-bottom:0.5rem;">
        Valor actual: <strong>50</strong>
      </div>

      <!-- 2) NUMÉRICO -->
      <input id="clave_numero" class="swal2-input" placeholder="Ej: Días con síntomas">
      <input id="dd-numero" class="swal2-input" placeholder="Ej: 3" type="number" min="0" step="1">

      <!-- 3) SWITCH SÍ/NO -->
      <input id="clave_switch" class="swal2-input" placeholder="Ej: Toma medicación diaria">
      <div style="display:flex; align-items:center; justify-content:flex-start; margin-top:8px; margin-left:150px">
        <label style="margin-right:8px;">Valor:</label>
        <label class="form-check form-switch" style="margin:0;">
          <input id="dd-switch" type="checkbox" class="form-check-input">
          <span style="margin-left:4px;" id="dd-switch-label">No</span>
        </label>
      </div>

      <hr>
      <h3 style="margin-top:1rem;">Otros datos adicionales</h3>
      <input id="clave1" class="swal2-input" placeholder="Campo 1">
      <input id="valor1" class="swal2-input" placeholder="Valor 1">
      <input id="clave2" class="swal2-input" placeholder="Campo 2 (opcional)">
      <input id="valor2" class="swal2-input" placeholder="Valor 2">
      <input id="clave3" class="swal2-input" placeholder="Campo 3 (opcional)">
      <input id="valor3" class="swal2-input" placeholder="Valor 3">
    `,
    didOpen: () => {
      const rangoInput = document.getElementById('dd-rango') as HTMLInputElement;
      const rangoValor = document.getElementById('dd-rango-valor') as HTMLDivElement;
      if (rangoInput && rangoValor) {
        rangoInput.addEventListener('input', () => {
          rangoValor.innerHTML = `Valor actual: <strong>${rangoInput.value}</strong>`;
        });
      }

      const switchInput = document.getElementById('dd-switch') as HTMLInputElement;
      const switchLabel = document.getElementById('dd-switch-label') as HTMLSpanElement;
      if (switchInput && switchLabel) {
        switchInput.addEventListener('change', () => {
          switchLabel.textContent = switchInput.checked ? 'Sí' : 'No';
        });
      }
    },
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: 'Guardar',
    preConfirm: () => {
      const reseña = (document.getElementById('reina') as HTMLTextAreaElement).value.trim();
      const diagnostico = (document.getElementById('diag') as HTMLTextAreaElement).value.trim();
      const altura = parseFloat((document.getElementById('hc-altura') as HTMLInputElement).value);
      const peso = parseFloat((document.getElementById('hc-peso') as HTMLInputElement).value);
      const temperatura = parseFloat((document.getElementById('hc-temperatura') as HTMLInputElement).value);
      const presion = (document.getElementById('hc-presion') as HTMLInputElement).value.trim();

      if (!reseña || !diagnostico || isNaN(altura) || isNaN(peso) || isNaN(temperatura) || !presion) {
        Swal.showValidationMessage('Por favor completá la reseña, diagnóstico y todos los datos médicos.');
        return;
      }

      
      const claveRango   = (document.getElementById('clave_rango') as HTMLInputElement).value.trim()   || 'Dato rango (0-100)';
      const claveNumero  = (document.getElementById('clave_numero') as HTMLInputElement).value.trim()  || 'Dato numérico';
      const claveSwitch  = (document.getElementById('clave_switch') as HTMLInputElement).value.trim()  || 'Dato Sí/No';

     
      const rango = parseInt((document.getElementById('dd-rango') as HTMLInputElement).value, 10);

      const numeroStr = (document.getElementById('dd-numero') as HTMLInputElement).value;
      const numero = numeroStr ? parseInt(numeroStr, 10) : NaN;

      const switchChecked = (document.getElementById('dd-switch') as HTMLInputElement).checked;

      if (isNaN(rango) || isNaN(numero)) {
        Swal.showValidationMessage('Completá correctamente los datos dinámicos de rango y numérico.');
        return;
      }

      const datos_dinamicos: { [clave: string]: string } = {};

      datos_dinamicos[claveRango]  = `${rango}`;
      datos_dinamicos[claveNumero] = `${numero}`;
      datos_dinamicos[claveSwitch] = switchChecked ? 'Sí' : 'No';

      for (let i = 1; i <= 3; i++) {
        const clave = (document.getElementById(`clave${i}`) as HTMLInputElement).value.trim();
        const valor = (document.getElementById(`valor${i}`) as HTMLInputElement).value.trim();
        if (clave && valor) {
          datos_dinamicos[clave] = valor;
        }
      }

      return { reseña, diagnostico, altura, peso, temperatura, presion, datos_dinamicos };
    }
  });

  if (!formValues) return;

  try {
    await this.turnosService.guardarHistoriaClinica({
      turno_id: turno.id,
      paciente_email: turno.paciente_email,
      especialista_email: this.userEmail!,
      altura: formValues.altura,
      peso: formValues.peso,
      temperatura: formValues.temperatura,
      presion: formValues.presion,
      datos_dinamicos: formValues.datos_dinamicos
    });

    await this.turnosService.finalizarTurno(turno.id, formValues.reseña, formValues.diagnostico);

    Swal.fire('Guardado', 'La historia clínica fue registrada con éxito.', 'success');
    this.cargarTurnos();
  } catch (error) {
    console.error(error);
    Swal.fire('Error', 'No se pudo guardar la historia clínica.', 'error');
  }
}



  verDetalles(turno: any) {
    const cancelacionHTML = turno.estado === 'cancelado'
      ? `<strong>Motivo de Cancelación:</strong> ${turno.comentario_cancelacion || '—'}<br><br>`
      : '';

    const realizadoHTML = turno.estado === 'realizado'
      ? `
        <strong>Comentario del Especialista:</strong><br>
        ${turno.resena_especialista || '—'}<br><br>
        <strong>Diagnóstico:</strong><br>
        ${turno.diagnostico || '—'}<br><br>
      `
      : '';

    Swal.fire({
      title: 'Detalles del Turno',
      html: `
        <div style="text-align:left">
          <strong>Paciente:</strong> ${turno.paciente_email}<br>
          <strong>Especialidad:</strong> ${turno.especialidad}<br>
          <strong>Comentario del Paciente:</strong> ${turno.comentario_paciente || '—'}<br>
          <strong>Estado:</strong> ${turno.estado.toUpperCase()}<br><br>
          ${cancelacionHTML}
          ${realizadoHTML}
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Cerrar'
    });
  }


  async cancelarTurno(turno: any) {
    let { value: motivo } = await Swal.fire({
      title: 'Motivo de cancelación',
      input: 'text',
      inputPlaceholder: 'Ingresá el motivo',
      showCancelButton: true
    });

    if (!motivo) return;

    motivo = 'Especialista canceló el turno: ' + motivo;

    try {
      await this.turnosService.cancelarTurno(turno.id, motivo);
      await Swal.fire('Turno cancelado', '', 'warning');
      await this.cargarTurnos(); 
    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'No se pudo cancelar el turno.', 'error');
    }
  }


  verResena(turno: any) {
    const calificacionHTML = turno.calificacion
      ? `
        <br><strong>Calificación del Paciente:</strong> ${turno.calificacion}/5<br>
        <strong>Comentario del Paciente:</strong><br>
        ${turno.comentario_paciente || '—'}
      `
      : '';

    Swal.fire({
      title: 'Resumen del Turno Realizado',
      html: `
        <div style="text-align:left">
          <strong>Comentario del Especialista:</strong><br>
          ${turno.resena_especialista || '—'}<br><br>
          <strong>Diagnóstico:</strong><br>
          ${turno.diagnostico || '—'}
          ${calificacionHTML}
        </div>
      `,
      icon: 'info',
      confirmButtonText: 'Cerrar'
    });
  }


  async cargarTurnos() {
    this.cargando = true;
    if (this.userEmail) {
      const todos = await this.turnosService.obtenerTurnosDelEspecialista(this.userEmail);
      this.turnos = todos;
    }
    this.cargando = false;
  }

  getDatosDinamicos(turno: any) {
  const historia = turno.historias_clinicas?.[0];
  if (!historia?.datos_dinamicos) return [];
  return Object.entries(historia.datos_dinamicos);
}



}
