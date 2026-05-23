import { Component, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common'; // <-- Importamos AsyncPipe
import { PersonaService } from '../services/persona'; 
import { Observable } from 'rxjs';

@Component({
  selector: 'app-personas',
  standalone: true,
  imports: [CommonModule, AsyncPipe], // <-- Añadimos AsyncPipe aquí
  templateUrl: './personas.html',
  styleUrl: './personas.css'
})
export class Personas implements OnInit {
  
  // Guardamos la petición directa como un Observable
  personas$: Observable<any[]> | undefined;

  constructor(private personaService: PersonaService) { }

  ngOnInit(): void {
    // Asignamos el flujo de datos directamente sin usar .subscribe()
    this.personas$ = this.personaService.getPersonas();
  }
}