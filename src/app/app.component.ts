
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { trigger, transition, style,animate,query,group} from '@angular/animations';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  animations: [
    trigger('routeAnimations', [
      transition('HomePage => LoginPage, HomePage => RegisterPage', slideTo('left')),
      transition('LoginPage => HomePage, RegisterPage => HomePage', slideTo('right')),

      // transición entre login y register
      transition('LoginPage <=> RegisterPage', [
        query(':enter, :leave', style({ position: 'fixed', width: '100%' }), { optional: true }),
        group([
          query(':leave', [
            animate('1200ms ease-in-out', style({ opacity: 0, transform: 'scale(0.9)' }))
          ], { optional: true }),
          query(':enter', [
            style({ opacity: 0, transform: 'scale(1.05)' }),
            animate('1200ms ease-in-out', style({ opacity: 1, transform: 'scale(1)' }))
          ], { optional: true })
        ])
      ]),
      transition('HomePage => MiPerfil', slideVertical('down')),

      transition('MiPerfil => HomePage', slideVertical('up')),

      transition('HomePage => SolicitarTurno, SolicitarTurno => HomePage', zoom()),

      transition('HomePage => MisTurnosPaciente, MisTurnosPaciente => HomePage', flipY()),


    ])
  ]
})
export class AppComponent {
  title = 'clinica-online';

  getAnimationData(outlet: RouterOutlet) {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
}

function slideTo(direction: 'left' | 'right') {
  return [
    query(':enter, :leave', style({ position: 'fixed', width: '100%' }), {
      optional: true
    }),
    group([
      query(':leave', [
        animate('750ms ease-out', style({ transform: `translateX(${direction === 'left' ? '-100%' : '100%'})` }))
      ], { optional: true }),
      query(':enter', [
        style({ transform: `translateX(${direction === 'left' ? '100%' : '-100%'})` }),
        animate('750ms ease-out', style({ transform: 'translateX(0%)' }))
      ], { optional: true })
    ])
  ];
}

function slideVertical(direction: 'up' | 'down') {
  return [
    query(':enter, :leave', style({ position: 'fixed', width: '100%' }), {
      optional: true
    }),
    group([
      query(
        ':leave',
        [
          animate(
            '750ms ease-out',
            style({
              transform: `translateY(${direction === 'up' ? '-100%' : '100%'})`,
              opacity: 0
            })
          )
        ],
        { optional: true }
      ),

     
      query(
        ':enter',
        [
          style({
            transform: `translateY(${direction === 'up' ? '100%' : '-100%'})`,
            opacity: 0
          }),
          animate(
            '750ms ease-out',
            style({
              transform: 'translateY(0%)',
              opacity: 1
            })
          )
        ],
        { optional: true }
      )
    ])
  ];
}


function zoom() {
  return [
    query(':enter, :leave', style({ position: 'fixed', width: '100%' }), { optional: true }),
    group([
      query(':leave', [
        style({ opacity: 1, transform: 'scale(1)' }),
        animate('300ms ease-out', style({ opacity: 0, transform: 'scale(0.9)' }))
      ], { optional: true }),
      query(':enter', [
        style({ opacity: 0, transform: 'scale(1.05)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ], { optional: true })
    ])
  ];
}


function flipY() {
  return [
    query(':enter, :leave', style({
      position: 'fixed',
      width: '100%',
      'backface-visibility': 'hidden',
      transformStyle: 'preserve-3d'
    }), { optional: true }),
    group([
      query(':leave', [
        style({ opacity: 1, transform: 'rotateY(0deg)' }),
        animate('500ms ease-out', style({ opacity: 0, transform: 'rotateY(90deg)' }))
      ], { optional: true }),
      query(':enter', [
        style({ opacity: 0, transform: 'rotateY(-90deg)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'rotateY(0deg)' }))
      ], { optional: true })
    ])
  ];
}

