import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { UserdashComponent } from './userdash/userdash.component';
import { UserhomeComponent } from './userhome/userhome.component';
import { AdminhomeComponent } from './adminhome/adminhome.component';
import { AdimdashComponent } from './adimdash/adimdash.component';
import { CartComponent } from './cart/cart.component';
import { DelarsComponent } from './delars/delars.component';
import { AddComponent } from './add/add.component';
import { ManageComponent } from './manage/manage.component';
import { ProductComponent } from './product/product.component';
import { DealerComponent } from './dealer/dealer.component';
import { SubscribeComponent } from './subscribe/subscribe.component';
import { SearchComponent } from './search/search.component';

const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'dashboard',component:UserdashComponent,
    children:[
     {path:'home',component:UserhomeComponent},
     {path:'cart',component:CartComponent},
     {path:'product',component:ProductComponent},
     {path:'subscribe',component:SubscribeComponent},
     {path:'dealer/:id',component:DelarsComponent},
     {path: 'search/:type',component:SearchComponent}
    ]
 },
 {path:'admindashboard',component:AdimdashComponent,
  children:[
   {path:'adminhome',component:AdminhomeComponent},
   {path:'add',component:AddComponent},
   {path:'manage',component:ManageComponent}
  ]
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
