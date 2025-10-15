import { Component } from '@angular/core';

interface Testimonial {
  id: number;
  text: string;
  name: string;
  position: string;
  company: string;
  initials: string;
  avatarColor: string;
}

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    {
      id: 1,
      text: 'Increíble servicio. Han transformado completamente la forma en que operamos. La atención al detalle y el soporte excepcional hacen toda la diferencia.',
      name: 'María González',
      position: 'CEO',
      company: 'TechStart',
      initials: 'MG',
      avatarColor: '#6366f1'
    },
    {
      id: 2,
      text: 'La mejor decisión que tomamos fue trabajar con este equipo. Resultados excepcionales en tiempo récord y un ROI que superó todas nuestras expectativas.',
      name: 'Carlos Rodríguez',
      position: 'Director de Marketing',
      company: 'Innovatech',
      initials: 'CR',
      avatarColor: '#10b981'
    },
    {
      id: 3,
      text: 'Profesionalismo y calidad en cada detalle. Superaron nuestras expectativas en todos los aspectos. Sin duda, los recomendaría a cualquier empresa.',
      name: 'Ana Martínez',
      position: 'CTO',
      company: 'Digital Solutions',
      initials: 'AM',
      avatarColor: '#f59e0b'
    }
  ];
}
