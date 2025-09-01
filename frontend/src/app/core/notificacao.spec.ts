// src/app/core/notificacao.spec.ts (sem depreciação)
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { NotificacaoService } from './notificacao';

describe('NotificacaoService', () => {
  let service: NotificacaoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(NotificacaoService);
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });
});