import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { ChooseRoleComponent } from './choose-role/choose-role.component';
import { LoginComponent } from './login/login.component';
import { UserComponent } from './user/user.component';

export const routes: Routes = [
    { path:'',component:LoginComponent },
    { path:'user',component:UserComponent },
    { path:'admin',component:AdminComponent },
    { path:'choose-role',component:ChooseRoleComponent },
    { path:'**',component:UserComponent },
    
];

@NgModule({
    imports:[RouterModule.forRoot(routes)],
    exports:[RouterModule]
})

export class AppRoutingModule{}