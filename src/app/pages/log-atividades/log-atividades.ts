// log-atividades.component.ts
import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Registro {
  cachorro: string;
  atividade: string;
  status: 'feito' | 'errado';
  horario: string;
}

interface Cachorro {
  nome: string;
  imagem: string;
}

@Component({
  selector: 'app-log-atividades',
  templateUrl: './log-atividades.html',
    imports: [CommonModule, FormsModule],
  styleUrls: ['./log-atividades.css']
})
export class LogAtividades implements AfterViewInit {
  @ViewChild('logContainer') logContainer!: ElementRef<HTMLDivElement>;

  // Exemplo de cachorros cadastrados
  cachorros: Cachorro[] = [
    { nome: 'Chuca', imagem: 'assets/chuca.png' },
    { nome: 'Pedrita', imagem: 'assets/pedrita.png' }
  ];

  // Log de atividades
  alertas: Registro[] = [
    { cachorro: 'Chuca', atividade: 'Defecou', status: 'feito', horario: '08:15' },
    { cachorro: 'Pedrita', atividade: 'Urinou', status: 'feito', horario: '08:20' }
  ];

  ngAfterViewInit() {
    this.scrollLogParaFim();
  }

  // Scroll automático
  scrollLogParaFim() {
    if (this.logContainer) {
      setTimeout(() => {
        this.logContainer.nativeElement.scrollTop = this.logContainer.nativeElement.scrollHeight;
      }, 50);
    }
  }

  // Retorna a imagem do cachorro
  getImagemCachorro(nome: string): string {
    const c = this.cachorros.find(c => c.nome === nome);
    return c?.imagem || 'assets/cachorro.png';
  }
}
