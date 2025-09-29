import { Component } from '@angular/core';
import { Event } from '../../models/event';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css'
})
export class ListEventComponent {
   title: string = 'Liste des événements';
    rechercher: string = 'Rechercher un evenement';
  list: Event[] = [
    {
      id: 1,
      titre: "Angular Summit",
      description: "Conférence sur Angular et l'écosystème front-end",
      date: new Date('2025-11-10'),
      lieu: 'Tunis',
      prix: 50.000,
      imageUrl: '/images/event1.png',
      organisateurId: 101,
      nbplaces: 25,
      nbrLike: 4
    },
    {
      id: 2,
      titre: "Web Dev Days",
      description: "Journée dédiée aux frameworks web moderns.",
      date: new Date('2025-01-05'),
      lieu: 'Ariana',
      prix: 30.000,
      imageUrl: '/images/event2.png',
      organisateurId: 102,
      nbplaces: 0,
      nbrLike: 3
    }
  ];
  
  likeEvent(event: Event) {
    event.nbrLike++;
  }
  isExpired(date: Date): boolean {
  return new Date(date) < new Date(); // true si la date est passée
}
searchText: string = '';

get filteredEvents(): Event[] {
  return this.list.filter(e=>
  e.titre.toLowerCase().includes(this.searchText.toLowerCase())||
  e.lieu.toLowerCase().includes(this.searchText.toLowerCase())

);
}
}
