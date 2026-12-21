import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
  function acceder(sesion: boolean, tienda: number | null, requiereTienda = true) {
    const auth = { isAuthenticated: () => sesion, currentStoreId: () => tienda };
    TestBed.configureTestingModule({ providers: [{ provide: AuthService, useValue: auth }] });
    const estado = TestBed.inject(Router).routerState.snapshot;
    estado.root.data = { requiresStore: requiereTienda };
    return TestBed.runInInjectionContext(() => authGuard(estado.root, estado));
  }

  it('solicita iniciar sesión cuando falta autenticación', () => {
    expect(acceder(false, null)).toEqual(TestBed.inject(Router).parseUrl('/login'));
  });

  it('pide seleccionar tienda para entrar en caja', () => {
    expect(acceder(true, null)).toEqual(TestBed.inject(Router).parseUrl('/portal/tiendas'));
  });

  it('permite entrar con la tienda seleccionada', () => {
    expect(acceder(true, 1)).toBe(true);
  });

  it('permite crear una tienda sin tener otra seleccionada', () => {
    expect(acceder(true, null, false)).toBe(true);
  });
});
