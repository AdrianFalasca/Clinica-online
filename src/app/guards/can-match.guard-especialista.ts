import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const canMatchGuardSoloEspecialista: CanMatchFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const email = await auth.obtenerUsuarioActual();

  if (!email) {
    router.navigate(['/acceso-denegado']);
    return false;
  }

  const tipo = await auth.obtenerTipoUsuario(email);

  if (tipo === 'especialista') {
    return true;
  }

  router.navigate(['/acceso-denegado']);
  return false;
};
