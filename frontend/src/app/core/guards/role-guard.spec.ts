import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { roleGuard } from './role.guard';

describe('roleGuard', () => {
  function entrarEnAdministracion(rol: string) {
    const usuario = { rol_nombre: 'Trabajador', rol_tienda: rol };
    const auth = { currentUser: () => usuario };
    TestBed.configureTestingModule({ providers: [{ provide: AuthService, useValue: auth }] });
    const estado = TestBed.inject(Router).routerState.snapshot;
    estado.root.data = { expectedRoles: ['Administrador'] };
    return TestBed.runInInjectionContext(() => roleGuard(estado.root, estado));
  }

  it('reconoce al propietario de la tienda', () => {
    expect(entrarEnAdministracion('Propietario')).toBe(true);
  });

  it('redirige al cajero al panel de trabajador', () => {
    expect(entrarEnAdministracion('Cajero')).toEqual(TestBed.inject(Router).parseUrl('/trabajador/dashboard'));
  });
});
