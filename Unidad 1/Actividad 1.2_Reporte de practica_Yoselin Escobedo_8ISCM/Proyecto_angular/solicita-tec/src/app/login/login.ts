import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {

  tipo: string = '';
  imagen: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.tipo = params['tipo'];

      if (this.tipo === 'admin') {
        this.imagen = '/administrador.png';
      }

      if (this.tipo === 'alumno') {
        this.imagen = '/usuario.png';
      }
    });
  }
}