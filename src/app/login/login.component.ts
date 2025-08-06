import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,   
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private router:Router){

  }

  login(){
      const response:LoginResponse={
    username:'kirubak492@gmail.com',
    roles:["admin","user"]
  };

  this.handleLogin(response);
}


handleLogin(response:LoginResponse){
  if(response.roles.length>1){
      this.router.navigate(['/choose-role'])
  }
  else if(response.roles.includes("admin")){
    this.router.navigate(['admin'])
  }
  else{
    this.router.navigate(['user'])
  }
}

}
interface LoginResponse{
  username:String;
  roles:String[];
}