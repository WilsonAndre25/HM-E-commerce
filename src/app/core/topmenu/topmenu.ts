import { Component, OnDestroy, OnInit } from '@angular/core';


import { RouterEvent, RouterLink, RouterLinkActive } from '@angular/router';

// import {faUser, faCoffe} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeModule } from '@fortawesome/angular-fontawesome'
import { faClipboard } from '@fortawesome/free-solid-svg-icons';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faRightFromBracket } from '@fortawesome/free-solid-svg-icons';


@Component({  
 
  selector: 'app-topmenu',
  imports: [RouterLink,RouterLinkActive,FontAwesomeModule ],
  templateUrl: './topmenu.html',
  styleUrl: './topmenu.css',

})
export class Topmenu  {

  












  faClipboard = faClipboard;
  faUser = faUser;
  faLogout = faRightFromBracket;

  menuOpen=false


}


