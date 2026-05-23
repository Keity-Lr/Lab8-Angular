import { Component } from '@angular/core';
import { Personas } from './personas/personas';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Personas], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Lab8-Angular';
}