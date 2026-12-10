import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'cplay-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly hits = [
    {
      id: '1',
      title: 'Stardew Valley',
      genreLabel: 'Симулятор',
      badgeClass: '',
      price: '399 ₽',
      image: 'images/stardew.jpg',
    },
    {
      id: '5',
      title: 'Spiritfarer',
      genreLabel: 'Приключение',
      badgeClass: 'badge-lavender',
      price: '549 ₽',
      image: 'images/spiritfarer.jpg',
    },
    {
      id: '7',
      title: 'It Takes Two',
      genreLabel: 'Приключение',
      badgeClass: 'badge-lavender',
      price: '599 ₽',
      image: 'images/ittakestwo.jpg',
    },
    {
      id: '8',
      title: 'Unpacking',
      genreLabel: 'Головоломка',
      badgeClass: 'badge-mint',
      price: '299 ₽',
      image: 'images/unpacking.jpg',
    },
  ];
}
