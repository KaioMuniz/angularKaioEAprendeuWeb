import { CommonModule } from '@angular/common';
import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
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
  selector: 'app-pagina-principal',
  templateUrl: './home.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./home.css']
})
export class Home implements AfterViewInit {
  @ViewChild('camera') cameraRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('logContainer') logContainer!: ElementRef<HTMLDivElement>;

  private stream?: MediaStream;

  // Lista de cachorros
  cachorros: Cachorro[] = [
    { nome: 'Chuca', imagem: '' },
    { nome: 'Pedrita', imagem: '' }
  ];

  // Objeto temporário para formulário
  novoCachorro: Cachorro = { nome: '', imagem: '' };

  // Alertas em tempo real
  alertas: Registro[] = [
    { cachorro: 'Chuca', atividade: 'Defecou', status: 'feito', horario: '08:15' },
    { cachorro: 'Pedrita', atividade: 'Urinou', status: 'feito', horario: '08:20' }
  ];

  analiseKaio: string = 'Tudo tranquilo até o momento.';

  ngAfterViewInit() {
    this.scrollLogParaFim();
  }

  // ======= Webcam =======
  async iniciarCamera(): Promise<void> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      this.cameraRef.nativeElement.srcObject = this.stream;
      this.registrarAtividade('Sistema', 'Webcam ativada', 'feito');
    } catch (erro) {
      console.error('Erro ao acessar a webcam:', erro);
      alert('Não foi possível acessar a webcam. Verifique as permissões do navegador.');
      this.registrarAtividade('Sistema', 'Falha ao ativar webcam', 'errado');
    }
  }

  pararCamera(): void {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = undefined;
      this.cameraRef.nativeElement.srcObject = null;
      this.registrarAtividade('Sistema', 'Webcam desligada', 'feito');
    }
  }

  // ======= Registro de atividades =======
  registrarAtividade(cachorro: string, atividade: string, status: 'feito' | 'errado') {
    const horario = new Date().toLocaleTimeString();
    this.alertas.push({ cachorro, atividade, status, horario });
    this.gerarAnaliseKaio();
    this.scrollLogParaFim();
  }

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
    if (!this.novoCachorro.nome) return alert('Informe o nome do cachorro.');

    this.cachorros.push({ ...this.novoCachorro });
    this.novoCachorro = { nome: '', imagem: '' };
  }

  // ======= Obter imagem para log =======
  getImagemCachorro(nome: string): string {
    const c = this.cachorros.find(c => c.nome === nome);
    return c?.imagem || 'assets/cachorro.png';
  }

  // ======= Análise automática =======
  gerarAnaliseKaio() {
    const errado = this.alertas.filter(r => r.status === 'errado');
    this.analiseKaio = errado.length > 0
      ? 'Alguns episódios fora do lugar detectados ❌. Pode ser necessário treino adicional ou atenção.'
      : 'Comportamento dos cachorros dentro do esperado 🐶';
  }

  // ======= Scroll automático =======
  scrollLogParaFim() {
    if (this.logContainer) {
      setTimeout(() => {
        this.logContainer.nativeElement.scrollTop = this.logContainer.nativeElement.scrollHeight;
      }, 50);
    }
  }
}
