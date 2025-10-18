import { CommonModule } from '@angular/common';
import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Registro {
  cachorro: string;
  atividade: string;
  status: 'feito' | 'errado';
  horario: string;
}

@Component({
  selector: 'app-webcam',
  templateUrl: './webcam.html',
    imports: [CommonModule, FormsModule],
  styleUrls: ['./webcam.css']
})
export class Webcam implements AfterViewInit {
  @ViewChild('camera') cameraRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('logContainer') logContainer!: ElementRef<HTMLDivElement>;

  private stream?: MediaStream;

  alertas: Registro[] = [];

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
    const registro: Registro = { cachorro, atividade, status, horario };
    this.alertas.push(registro);
    this.scrollLogParaFim();
  }

  // ======= Scroll automático do log =======
  scrollLogParaFim() {
    if (this.logContainer) {
      setTimeout(() => {
        this.logContainer.nativeElement.scrollTop = this.logContainer.nativeElement.scrollHeight;
      }, 50);
    }
  }
}
