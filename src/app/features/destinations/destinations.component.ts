import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './destinations.component.html',
  styleUrl: './destinations.component.scss'
})
export class DestinationsComponent {
  destinations = [
    {
      name: 'Merzouga',
      images: [
        'images/destinations/merzouga.jpg',
        'images/destinations/zagora.jpg',
        'images/destinations/agafay.jpg'
      ],
      price: '€150',
      duration: '2 Days / 1 Night',
      description: 'Experience the towering dunes of Erg Chebbi, camel trekking, and a night in a luxury desert camp under the stars.',
      fullInfo: 'Merzouga is a small Moroccan town in the Sahara Desert, near the Algerian border. It’s known as a gateway to Erg Chebbi, a huge expanse of sand dunes north of town. Here, you will experience authentic camel treks during the golden hour, traditional Berber music around the campfire, and sleep in comfortable nomad tents. You can also explore the surroundings on quad bikes or 4x4 vehicles. The sunrise over the dunes is a once in a lifetime experience.',
      expanded: false
    },
    {
      name: 'Zagora',
      images: [
        'images/destinations/zagora.jpg',
        'images/destinations/merzouga.jpg',
        'images/destinations/agafay.jpg'
      ],
      price: '€120',
      duration: '2 Days / 1 Night',
      description: 'A perfect short trip featuring the Draa Valley oasis, ancient kasbahs, and a peaceful desert landscape.',
      fullInfo: 'Zagora provides an authentic but slightly different desert experience characterized by vast rocky plains and smaller dunes compared to Merzouga. The journey to Zagora takes you through the magnificent Draa Valley, famous for its millions of palm trees and ancient kasbahs. It is the perfect option for those with limited time who still want to experience a camel ride, starry desert nights, and beautiful Moroccan landscapes without traveling too far from Marrakech.',
      expanded: false
    },
    {
      name: 'Agafay',
      images: [
        'images/destinations/agafay.jpg',
        'images/destinations/zagora.jpg',
        'images/destinations/merzouga.jpg'
      ],
      price: '€90',
      duration: '1 Day Trip',
      description: 'Just outside Marrakech, the Agafay rocky desert offers a stunning lunar-like landscape for quad biking and sunset dinners.',
      fullInfo: 'Agafay is not a sand desert, but a rocky plain located just 40 minutes away from Marrakech. It features a spectacular lunar landscape with the snow-capped Atlas Mountains as a backdrop. It’s the ideal destination for travelers who do not have multiple days to spend traveling south but still want to enjoy a luxurious desert buggy adventure or a romantic dinner under a luxury tent. The sunsets here are simply breathtaking.',
      expanded: false
    }
  ];

  toggleExpand(index: number): void {
    this.destinations[index].expanded = !this.destinations[index].expanded;
  }
}
