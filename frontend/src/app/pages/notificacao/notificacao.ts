import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificacaoService } from '../../core/notificacao';
import { v4 as uuidv4 } from 'uuid';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

type Item = { mensagemId: string; conteudo: string; status: string; intervalId?: any };

@Component({
  selector: 'app-notificacao',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatToolbarModule, MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatChipsModule, MatIconModule, MatSnackBarModule
  ],
  templateUrl: './notificacao.html',
  styleUrls: ['./notificacao.scss'],
})
export class NotificacaoComponent implements OnDestroy {
  conteudoMensagem = '';
  itens: Item[] = [];

  constructor(private svc: NotificacaoService, private snack: MatSnackBar) {}

  enviar() {
    const msg = this.conteudoMensagem.trim();
    if (!msg) return;

    const mensagemId = uuidv4();

    this.svc.enviar(mensagemId, msg).subscribe(() => {
      const item: Item = { mensagemId, conteudo: msg, status: 'AGUARDANDO_PROCESSAMENTO' };
      this.itens.unshift(item);
      this.conteudoMensagem = '';
      this.snack.open('Notificação enviada!', 'OK', { duration: 2000 });

      // polling simples a cada 3s
      item.intervalId = setInterval(() => {
        this.svc.status(mensagemId).subscribe(({ status }) => {
          item.status = status;
          if (status === 'PROCESSADO_SUCESSO' || status === 'FALHA_PROCESSAMENTO') {
            clearInterval(item.intervalId);
          }
        });
      }, 3000);
    });
  }

  chipColor(status: string): 'primary' | 'accent' | 'warn' {
    if (status === 'AGUARDANDO_PROCESSAMENTO') return 'accent';
    if (status === 'FALHA_PROCESSAMENTO') return 'warn';
    return 'primary';
  }

  ngOnDestroy(): void {
    this.itens.forEach(i => i.intervalId && clearInterval(i.intervalId));
  }
}
