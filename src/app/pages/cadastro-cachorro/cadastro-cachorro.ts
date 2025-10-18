import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Cachorro {
  nome: string;
  imagem: string;
}

@Component({
  selector: 'app-cadastro-cachorro',
  templateUrl: './cadastro-cachorro.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./cadastro-cachorro.css']
})
export class CadastroCachorro {

  // Lista de cachorros
  cachorros: Cachorro[] = [
    { nome: 'Chuca', imagem: '' },
    { nome: 'Pedrita', imagem: '' }
  ];

  // Objeto temporário para formulário
  novoCachorro: Cachorro = { nome: '', imagem: '' };

  // ======= Seleção de imagem =======
  selecionarImagem(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const arquivo = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.novoCachorro.imagem = reader.result as string;
      };
      reader.readAsDataURL(arquivo);
    }
  }

  // ======= Cadastro do cachorro =======
  cadastrarCachorro(event: Event) {
    event.preventDefault();
    if (!this.novoCachorro.nome) {
      alert('Informe o nome do cachorro.');
      return;
    }

    this.cachorros.push({ ...this.novoCachorro });
    this.novoCachorro = { nome: '', imagem: '' }; // resetar formulário
  }
}
