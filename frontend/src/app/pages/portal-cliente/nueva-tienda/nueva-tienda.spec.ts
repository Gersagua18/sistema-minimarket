import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevaTiendaComponent } from './nueva-tienda';

describe('NuevaTiendaComponent', () => {
  let component: NuevaTiendaComponent;
  let fixture: ComponentFixture<NuevaTiendaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
      imports: [NuevaTiendaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NuevaTiendaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
