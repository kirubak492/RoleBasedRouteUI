import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-choose-role',
  imports: [],
  templateUrl: './choose-role.component.html',
  styleUrl: './choose-role.component.css'
})
export class ChooseRoleComponent {

    constructor(private router:Router){

    }
    loginas(role: string) {
      this.router.navigate([role])
    }

}
