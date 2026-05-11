import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'directiva';
   tecnologias: string[] = [];

  cargando = false;

  estado = 'Pendiente...';

  cargarDatos() {

    if (this.tecnologias.length > 0) {
      this.borrarDatos();
      return;
    }

    this.cargando = true;
    this.estado = 'Cargando...';

    setTimeout(() => {

      this.tecnologias = [
        'Angular',
        'TypeScript',
        'Java'
      ];

      this.cargando = false;
      this.estado = 'Listo';

    }, 2000);

  }

  borrarDatos() {
    this.tecnologias = [];
    this.estado = 'Pendiente...';
  }

}
