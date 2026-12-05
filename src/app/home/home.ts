import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink,RouterOutlet],
  standalone:true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
