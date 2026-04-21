import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  products = [
    { id: 1, name: 'Vaso para plantas', desc: 'Vaso com acabamento opaco preto', price: 'R$ 29,90' },
    { id: 2, name: 'Porta Canetas', desc: 'Porta Canetas em PLA preto', price: 'R$ 29,90' },
    { id: 3, name: 'Porta Palhetas', desc: 'Porta Palhetas impressa em PETG', price: 'R$ 19,90' },
  ]
}