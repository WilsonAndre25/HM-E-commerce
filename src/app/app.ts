import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from "./core/footer/footer";
import { Login } from "./core/login/login";
import{Header} from "./core/header/header"

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';




@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Login,Header, FontAwesomeModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {




  protected readonly title = signal('hm_loja');
}
