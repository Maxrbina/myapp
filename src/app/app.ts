import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-shop');
  name = "Maxim";
  age = 20;
  productos = [
    { id:1, name: 'manzana' },
    { id:2, name: 'pera' },
    { id:3, name: 'banana' }
  ];

}
