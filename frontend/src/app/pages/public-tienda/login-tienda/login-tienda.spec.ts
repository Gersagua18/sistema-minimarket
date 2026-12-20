import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginTiendaComponent } from './login-tienda';

describe('LoginTiendaComponent', () => {
  let component: LoginTiendaComponent;
  let fixture: ComponentFixture<LoginTiendaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
      imports: [LoginTiendaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginTiendaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
