
import { trigger, state, style, transition, animate } from '@angular/animations';

import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, AfterViewInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TiltDirective } from '../../shared/directives/tilt.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface Event {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  location: string;
  image: string;
  guests: number;
  featured?: boolean;
  gallery?: string[];
}
@Component({
  selector: 'app-eventos',
  imports: [CommonModule, RouterLink, TiltDirective, RevealDirective],
  templateUrl: './eventos.component.html',
  styleUrl: './eventos.component.scss',
  animations: [
    // Animación para los botones de navegación
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'scale(0.8)' }))
      ])
    ]),

    // Animación para el modal
    trigger('modalAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9) translateY(50px)' }),
        animate('400ms cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'scale(1) translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms cubic-bezier(0.4, 0, 1, 1)',
          style({ opacity: 0, transform: 'scale(0.9) translateY(20px)' }))
      ])
    ])
  ]
})
export class EventosComponent implements AfterViewInit {
 @ViewChild('scrollContainer') scrollContainer!: ElementRef<HTMLDivElement>;

  // Eventos recientes con información detallada
  events: Event[] = [
    {
      id: '1',
      title: 'Boda Mar & Cielo',
      subtitle: 'Una celebración frente al océano',
      category: 'Boda',
      date: 'Octubre 2024',
      location: 'Cartagena',
      image: 'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?q=80&w=1400',
      guests: 180,
      featured: true,
      gallery: [
        'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?q=80&w=400',
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=400',
        'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=400'
      ]
    },
    {
      id: '2',
      title: 'Gala Empresarial Tech Summit',
      subtitle: 'Innovación y networking de alto nivel',
      category: 'Corporativo',
      date: 'Septiembre 2024',
      location: 'Bogotá',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1400',
      guests: 250,
      gallery: [
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=400',
        'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=400'
      ]
    },
    {
      id: '3',
      title: 'Fiesta Temática Años 80',
      subtitle: 'Cumpleaños lleno de color y diversión',
      category: 'Cumpleaños',
      date: 'Agosto 2024',
      location: 'Medellín',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1400',
      guests: 120,
      featured: true,
      gallery: [
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=400',
        'https://images.unsplash.com/photo-1530023367847-a683933f4172?q=80&w=400'
      ]
    },
    {
      id: '4',
      title: 'Aniversario Romántico',
      subtitle: 'Celebración íntima bajo las estrellas',
      category: 'Aniversario',
      date: 'Julio 2024',
      location: 'Villa de Leyva',
      image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=1400',
      guests: 50,
      gallery: [
        'https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=400'
      ]
    },
    {
      id: '5',
      title: 'Quinceañera de Ensueño',
      subtitle: 'Una noche mágica para recordar',
      category: 'Quinceañera',
      date: 'Junio 2024',
      location: 'Cali',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1400',
      guests: 200,
      gallery: [
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=400'
      ]
    },
    {
      id: '6',
      title: 'Baby Shower Garden Party',
      subtitle: 'Celebración al aire libre',
      category: 'Baby Shower',
      date: 'Mayo 2024',
      location: 'Pereira',
      image: 'https://images.unsplash.com/photo-1530023367847-a683933f4172?q=80&w=1400',
      guests: 80,
      gallery: [
        'https://images.unsplash.com/photo-1530023367847-a683933f4172?q=80&w=400'
      ]
    },
    {
      id: '7',
      title: 'Lanzamiento de Producto',
      subtitle: 'Evento corporativo de alto impacto',
      category: 'Corporativo',
      date: 'Abril 2024',
      location: 'Bogotá',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1400',
      guests: 300,
      featured: true,
      gallery: [
        'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=400'
      ]
    },
    {
      id: '8',
      title: 'Graduación Universitaria',
      subtitle: 'Celebrando logros y nuevos comienzos',
      category: 'Graduación',
      date: 'Marzo 2024',
      location: 'Barranquilla',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1400',
      guests: 150,
      gallery: [
        'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=400'
      ]
    }
  ];

  // Estado de navegación
  canScrollLeft = signal(false);
  canScrollRight = signal(true);
  currentScrollPosition = signal(0);

  // Evento seleccionado para modal
  selectedEvent = signal<Event | null>(null);

  // Filtro de categoría
  selectedCategory = signal<string>('Todos');

  categories = ['Todos', 'Boda', 'Corporativo', 'Cumpleaños', 'Quinceañera', 'Baby Shower', 'Graduación', 'Aniversario'];

  // Eventos filtrados
  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    if (category === 'Todos') return this.events;
    return this.events.filter(e => e.category === category);
  });

   progress = signal(0); // 0..1
  ngAfterViewInit() {
    this.checkScrollButtons();
  this.updateScrollState();
    this.scrollContainer?.nativeElement.addEventListener('scroll', () => this.updateScrollState());


    // Listener para actualizar botones al hacer scroll
    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.addEventListener('scroll', () => {
        this.checkScrollButtons();
      });
    }
  }

   onScroll() { this.updateScrollState(); }


  private updateScrollState() {
    const el = this.scrollContainer?.nativeElement;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(1, scrollWidth - clientWidth);

    this.canScrollLeft.set(scrollLeft > 10);
    this.canScrollRight.set(scrollLeft < scrollWidth - clientWidth - 10);
    this.currentScrollPosition.set(scrollLeft);
    this.progress.set(scrollLeft / maxScroll); // <-- aquí calculas el valor seguro
  }
  // Navegar hacia la izquierda
  scrollLeft() {
    if (!this.scrollContainer) return;

    const container = this.scrollContainer.nativeElement;
    const scrollAmount = container.offsetWidth * 0.8;

    container.scrollTo({
      left: container.scrollLeft - scrollAmount,
      behavior: 'smooth'
    });
  }

  // Navegar hacia la derecha
  scrollRight() {
    if (!this.scrollContainer) return;

    const container = this.scrollContainer.nativeElement;
    const scrollAmount = container.offsetWidth * 0.8;

    container.scrollTo({
      left: container.scrollLeft + scrollAmount,
      behavior: 'smooth'
    });
  }

  // Verificar si se pueden mostrar los botones de navegación
  checkScrollButtons() {
    if (!this.scrollContainer) return;

    const container = this.scrollContainer.nativeElement;
    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;

    this.canScrollLeft.set(scrollLeft > 10);
    this.canScrollRight.set(scrollLeft < scrollWidth - clientWidth - 10);
    this.currentScrollPosition.set(scrollLeft);
  }

  // Abrir modal con detalles del evento
  openEventDetails(event: Event) {
    this.selectedEvent.set(event);
    document.body.style.overflow = 'hidden';
  }

  // Cerrar modal
  closeEventDetails() {
    this.selectedEvent.set(null);
    document.body.style.overflow = '';
  }

  // Cambiar filtro de categoría
  filterByCategory(category: string) {
    this.selectedCategory.set(category);

    // Resetear scroll al filtrar
    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }

  // Obtener icono según categoría
  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      'Boda': '💍',
      'Corporativo': '🏢',
      'Cumpleaños': '🎂',
      'Quinceañera': '👑',
      'Baby Shower': '👶',
      'Graduación': '🎓',
      'Aniversario': '💕'
    };
    return icons[category] || '🎉';
  }
}
