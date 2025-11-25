import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filtrarTurnosAdmin',
  standalone: true
})
export class FiltrarTurnosAdminPipe implements PipeTransform {
  transform(turnos: any[], filtro: string): any[] {
    if (!filtro) return turnos || [];

    const texto = filtro.toLowerCase();

    return turnos.filter(turno => {
      const especialista = turno.especialistas;
      const paciente = turno.pacientes;

      const matchEspecialidad =
        turno.especialidad?.toLowerCase().includes(texto);

      const matchEspecialista =
        especialista &&
        (
          especialista.nombre?.toLowerCase().includes(texto) ||
          especialista.apellido?.toLowerCase().includes(texto) ||
          especialista.mail?.toLowerCase().includes(texto)
        );

      const matchPaciente =
        paciente &&
        (
          paciente.nombre?.toLowerCase().includes(texto) ||
          paciente.apellido?.toLowerCase().includes(texto) ||
          paciente.mail?.toLowerCase().includes(texto)
        );

      return matchEspecialidad || matchEspecialista || matchPaciente;
    });
  }
}
