import { Component } from '@angular/core';
import { Topmenu } from '../topmenu/topmenu';
import { Login } from '../login/login';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-header',
  imports: [Topmenu,Login],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

}
