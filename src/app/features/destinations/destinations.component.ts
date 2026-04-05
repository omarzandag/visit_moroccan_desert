import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './destinations.component.html',
  styleUrl: './destinations.component.scss'
})
export class DestinationsComponent {
  destinations = [
    {
      name: 'Merzouga',
      key: 'merzouga',
      images: [
        'images/destinations/merzouga.jpg',
        'images/destinations/merzouga-1.jpg',
        'images/destinations/zagora.jpg'
      ],
      price: '€150',
      duration: '2 Days / 1 Night',
      expanded: false
    },
    {
      name: 'Zagora',
      key: 'zagora',
      images: [
        'images/destinations/zagora.jpg',
        'images/destinations/zagora-1.jpg',
        'images/destinations/merzouga.jpg'
      ],
      price: '€120',
      duration: '2 Days / 1 Night',
      expanded: false
    },
    {
      name: 'Agafay',
      key: 'agafay',
      images: [
        'images/destinations/agafay.jpg',
        'images/destinations/agafay-1.jpg',
        'images/destinations/zagora.jpg'
      ],
      price: '€90',
      duration: '1 Day Trip',
      expanded: false
    },
    {
      name: 'Ouarzazate',
      key: 'ouarzazate',
      images: [
        'images/destinations/agafay.jpg',
        'images/destinations/merzouga.jpg',
        'images/destinations/zagora.jpg'
      ],
      price: '€110',
      duration: '2 Days / 1 Night',
      expanded: false
    },
    {
      name: 'Mhamid El Ghezlan',
      key: 'mhamid',
      images: [
        'images/destinations/merzouga.jpg',
        'images/destinations/zagora.jpg',
        'images/destinations/agafay.jpg'
      ],
      price: '€130',
      duration: '3 Days / 2 Nights',
      expanded: false
    },
    {
      name: 'Errachidia',
      key: 'errachidia',
      images: [
        'images/destinations/zagora.jpg',
        'images/destinations/merzouga.jpg',
        'images/destinations/agafay.jpg'
      ],
      price: '€140',
      duration: '2 Days / 1 Night',
      expanded: false
    }
  ];

  toggleExpand(index: number): void {
    this.destinations[index].expanded = !this.destinations[index].expanded;
  }
}
