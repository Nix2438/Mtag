import { Component } from '@angular/core';
import * as L from 'leaflet';
import { IonButtons, IonContent, IonHeader, IonMenuButton, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-carte',
  templateUrl: './carte.page.html',
  styleUrls: ['./carte.page.scss'],
  imports: [IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent],
})
export class CartePage {
  private map?: L.Map;

  ionViewDidEnter() {
    if (!this.map) {
      this.map = L.map('map').setView([45.1885, 5.7245], 13); // Grenoble, zoom 13
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
      }).addTo(this.map);
    }
    this.map.invalidateSize();
  }
}