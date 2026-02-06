import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Usuarios } from './components/usuarios/usuarios';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,Usuarios],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projetoAula16');
}
