import { Component } from '@angular/core';

interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-features',
  imports: [],
  templateUrl: './features.html',
  styleUrl: './features.scss'
})
export class FeaturesComponent {
  features: Feature[] = [
    {
      id: 1,
      icon: '⚡',
      title: 'Rendimiento Ultra Rápido',
      description: 'Optimizado para cargar en milisegundos, garantizando la mejor experiencia de usuario posible.',
      color: '#fef3c7'
    },
    {
      id: 2,
      icon: '🔒',
      title: 'Seguridad Avanzada',
      description: 'Protección de datos de nivel empresarial con encriptación de extremo a extremo.',
      color: '#dbeafe'
    },
    {
      id: 3,
      icon: '🎨',
      title: 'Diseño Intuitivo',
      description: 'Interfaz moderna y fácil de usar, diseñada pensando en la mejor experiencia del usuario.',
      color: '#fce7f3'
    },
    {
      id: 4,
      icon: '📊',
      title: 'Análisis en Tiempo Real',
      description: 'Obtén insights valiosos con estadísticas y reportes detallados en tiempo real.',
      color: '#dcfce7'
    },
    {
      id: 5,
      icon: '🌐',
      title: 'Acceso Multiplataforma',
      description: 'Funciona perfectamente en todos tus dispositivos, en cualquier momento y lugar.',
      color: '#e0e7ff'
    },
    {
      id: 6,
      icon: '🚀',
      title: 'Actualizaciones Continuas',
      description: 'Mejoras constantes y nuevas funcionalidades basadas en feedback de usuarios.',
      color: '#fed7aa'
    }
  ];
}
