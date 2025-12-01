import { Component } from '@angular/core';

@Component({
  selector: 'app-homen',
  imports: [],
  templateUrl: './homen.html',
  styleUrl: './homen.css',
})


export class Homen {

  
  submenuVisible: { [key: string]: boolean } = {
    homem: false,
    mulher: false
  };

  showSubmenu(menu: string) {
    this.submenuVisible[menu] = true;
  }

  hideSubmenu(menu: string) {
    this.submenuVisible[menu] = false;
  }



}
