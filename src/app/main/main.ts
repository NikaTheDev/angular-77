import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StarPipe } from '../star-pipe';

@Component({
  selector: 'app-main',
  imports: [CommonModule, StarPipe],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  text1 = 'someText';
  text2 = 'SOmeText';
  text3 = 'soMeteXt';
  percent = 0.01;
  price = 99.99;

  rating = 3;
}
