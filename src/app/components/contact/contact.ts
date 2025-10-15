import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  formData: ContactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  onSubmit() {
    console.log('Formulario enviado:', this.formData);
    // Aquí puedes agregar la lógica para enviar el formulario
    alert('¡Gracias por contactarnos! Te responderemos pronto.');

    // Limpiar formulario
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}
