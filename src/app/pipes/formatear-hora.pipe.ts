import { Pipe, PipeTransform } from '@angular/core';
import Moment from 'moment';

@Pipe({
  name: 'formatearHora',
  standalone: true
})
export class FormatearHoraPipe implements PipeTransform {
  transform(value: string): string {
    return Moment(value).format('HH:mm'); //convierte de fechaHora en formato string  "2025-11-18T18:30:00" a ... hh:mm
  }
}
