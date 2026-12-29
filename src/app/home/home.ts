import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { navigation } from '../navigation';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  readonly features = navigation.filter(item => item.path !== '/' && item.path !== '/about');
}
