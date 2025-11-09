import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TiltDirective } from '../../shared/directives/tilt.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { trigger, transition, style, animate } from '@angular/animations'; // <- IMPORTANTE

interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  gradient: string;
  image: string;
  popular?: boolean;
}

interface Process {
  step: number;
  title: string;
  description: string;
  icon: string;
}

interface Addon {
  name: string;
  description: string;
  icon: string;
  price: string;
}

@Component({
  selector: 'app-servicios',
  imports: [CommonModule, RouterLink, TiltDirective, RevealDirective],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.scss',
  animations: [
    trigger('expandCollapse', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-30px)', height: 0, overflow: 'hidden' }),
        animate('400ms cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateY(0)', height: '*' })
        )
      ]),
      transition(':leave', [
        animate('300ms cubic-bezier(0.4, 0, 1, 1)',
          style({ opacity: 0, transform: 'translateY(-20px)', height: 0 })
        )
      ])
    ])
  ]

})
export class ServiciosComponent {

  // Servicios principales con información detallada
  services: Service[] = [
    {
      id: 'catering',
      icon: '🍽️',
      title: 'Catering Gourmet',
      description: 'Menús personalizados diseñados por chefs expertos con ingredientes premium seleccionados.',
      features: [
        'Menús personalizados a tu gusto',
        'Degustación previa incluida',
        'Opciones vegetarianas y veganas',
        'Cocina en vivo disponible',
        'Bebidas y coctelería premium',
        'Servicio de mesa profesional'
      ],
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1200',
      popular: true
    },
    {
      id: 'decoracion',
      icon: '🎨',
      title: 'Decoración & Diseño',
      description: 'Conceptos creativos únicos que transforman espacios en experiencias memorables.',
      features: [
        'Diseño conceptual personalizado',
        'Arreglos florales premium',
        'Iluminación arquitectónica',
        'Mobiliario de lujo',
        'Textiles y mantelería fina',
        'Montaje y desmontaje incluido'
      ],
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      image: 'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?q=80&w=1200'
    },
    {
      id: 'logistica',
      icon: '⚡',
      title: 'Logística Integral',
      description: 'Coordinación completa para que no te preocupes por ningún detalle del evento.',
      features: [
        'Coordinación general del evento',
        'Personal capacitado',
        'Gestión de proveedores',
        'Timeline detallado',
        'Atención de emergencias',
        'Seguimiento post-evento'
      ],
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200'
    },
    {
      id: 'entretenimiento',
      icon: '🎭',
      title: 'Entretenimiento',
      description: 'Shows en vivo, música y animación para hacer tu evento inolvidable.',
      features: [
        'DJ y bandas en vivo',
        'Shows y performances',
        'Animación infantil',
        'Photo booth personalizado',
        'Video mapping',
        'Pirotecnia y efectos especiales'
      ],
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200'
    },
    {
      id: 'tecnologia',
      icon: '📱',
      title: 'Tecnología & AV',
      description: 'Equipos audiovisuales de última generación para presentaciones impactantes.',
      features: [
        'Pantallas LED gigantes',
        'Sistema de sonido profesional',
        'Proyecciones y mapping',
        'Streaming en vivo',
        'Grabación profesional',
        'Apps de evento personalizadas'
      ],
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200'
    },
    {
      id: 'transporte',
      icon: '🚗',
      title: 'Transporte VIP',
      description: 'Traslados cómodos y seguros para tus invitados con vehículos de lujo.',
      features: [
        'Vehículos de lujo',
        'Choferes profesionales',
        'Rutas planificadas',
        'Shuttle para invitados',
        'Valet parking',
        'Coordinación de llegadas'
      ],
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1200'
    }
  ];

  // Proceso de trabajo
  process: Process[] = [
    {
      step: 1,
      title: 'Consulta Inicial',
      description: 'Conversamos sobre tu visión, necesidades y presupuesto',
      icon: '💬'
    },
    {
      step: 2,
      title: 'Propuesta Personalizada',
      description: 'Diseñamos un plan detallado con opciones y cotización',
      icon: '📋'
    },
    {
      step: 3,
      title: 'Planificación',
      description: 'Coordinamos cada detalle y confirmamos proveedores',
      icon: '📅'
    },
    {
      step: 4,
      title: 'Ejecución Perfecta',
      description: 'Realizamos tu evento sin contratiempos ni estrés',
      icon: '✨'
    }
  ];

  // Servicios adicionales
  addons: Addon[] = [
    { name: 'Invitaciones Digitales', description: 'Diseños animados personalizados', icon: '💌', price: 'Desde $150' },
    { name: 'Recuerdos Personalizados', description: 'Souvenirs únicos para invitados', icon: '🎁', price: 'Desde $5/u' },
    { name: 'Maquillaje & Peinado', description: 'Estilistas profesionales', icon: '💄', price: 'Desde $80' },
    { name: 'Fotografía & Video', description: 'Cobertura completa HD/4K', icon: '📸', price: 'Desde $800' },
    { name: 'Torta Personalizada', description: 'Diseños exclusivos a medida', icon: '🎂', price: 'Desde $200' },
    { name: 'Bar de Cocteles', description: 'Mixólogos profesionales', icon: '🍸', price: 'Desde $500' }
  ];

  selectedService = signal<string | null>(null);
  hoveredCard = signal<string | null>(null);

  selectService(serviceId: string) {
    this.selectedService.set(
      this.selectedService() === serviceId ? null : serviceId
    );
  }

  getSelectedServiceData() {
    return this.services.find(s => s.id === this.selectedService());
  }

  onCardHover(serviceId: string | null) {
    this.hoveredCard.set(serviceId);
  }

  scrollToContact() {
    // Si tienes una sección de contacto, hace scroll hacia ella
    const contactSection = document.querySelector('.contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
