import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss'
})
export class ContactoComponent {

   nombre = ''; email = ''; telefono = ''; mensaje = '';

  abrirWhatsApp() {
    const texto = `Hola, soy ${this.nombre}. Quiero cotizar: ${this.mensaje}`;
    const url = `https://wa.me/573001112233?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
  }
}
