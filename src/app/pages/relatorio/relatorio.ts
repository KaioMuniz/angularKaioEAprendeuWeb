// relatorio.component.ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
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
  selector: 'app-relatorio',
  templateUrl: './relatorio.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./relatorio.css']
})
export class Relatorio {
  // Exemplo de cachorros cadastrados
  cachorros: Cachorro[] = [
    { nome: 'Chuca', imagem: 'assets/chuca.png' },
    { nome: 'Pedrita', imagem: 'assets/pedrita.png' }
  ];

  // Relatório de atividades
  relatorio: Registro[] = [
    { cachorro: 'Chuca', atividade: 'Defecou', status: 'feito', horario: '08:15' },
    { cachorro: 'Pedrita', atividade: 'Urinou', status: 'feito', horario: '08:20' }
  ];

  // Análise do Kaio/Veterinário
  analiseKaio: string = 'Tudo tranquilo até o momento. Alguns episódios fora do lugar podem exigir atenção.';

  // Retorna a imagem do cachorro
  getImagemCachorro(nome: string): string {
    const c = this.cachorros.find(c => c.nome === nome);
    return c?.imagem || 'assets/cachorro.png';
  }
}
