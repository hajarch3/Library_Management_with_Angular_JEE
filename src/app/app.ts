import { Component, signal } from '@angular/core';
import { Menu } from './menu/menu';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Menu, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  // Signal pour le titre (facultatif)
  protected readonly title = signal("Livre d'Or");
}
