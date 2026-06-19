import { Component } from '@angular/core';

export interface Producto {
id: number;
nombre: string;
precio: number;
descripcion: string;
imagen: string;
}

@Component({
  selector: 'app-models',
  imports: [],
  templateUrl: './models.html',
  styleUrl: './models.css',
})
export class Models {}
