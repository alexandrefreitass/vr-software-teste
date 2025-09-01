// src/app/core/notificacao.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificacaoService {
  private base = 'http://localhost:3000'; // backend

  constructor(private http: HttpClient) {}

  enviar(mensagemId: string, conteudoMensagem: string): Observable<any> {
    return this.http.post(`${this.base}/api/notificar`, { mensagemId, conteudoMensagem });
  }

  status(mensagemId: string): Observable<{ mensagemId: string; status: string }> {
    return this.http.get<{ mensagemId: string; status: string }>(
      `${this.base}/api/notificacao/status/${mensagemId}`
    );
  }
}