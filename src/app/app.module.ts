import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { UserdashComponent } from './userdash/userdash.component';
import { AdimdashComponent } from './adimdash/adimdash.component';
import { UserhomeComponent } from './userhome/userhome.component';
import { AdminhomeComponent } from './adminhome/adminhome.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DelarsComponent } from './delars/delars.component';
import { CartComponent } from './cart/cart.component';
import { MyordersComponent } from './myorders/myorders.component';
import { TypesComponent } from './types/types.component';
import { ManageComponent } from './manage/manage.component';
import { MycustomersComponent } from './mycustomers/mycustomers.component';
import { AddComponent } from './add/add.component';
import { ProductComponent } from './product/product.component';
import { DealerComponent } from './dealer/dealer.component';
import { SubscribeComponent } from './subscribe/subscribe.component';
import { SearchComponent } from './search/search.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    UserdashComponent,
    AdimdashComponent,
    UserhomeComponent,
    AdminhomeComponent,
    DelarsComponent,
    CartComponent,
    MyordersComponent,
    TypesComponent,
    ManageComponent,
    MycustomersComponent,
    AddComponent,
    ProductComponent,
    DealerComponent,
    SubscribeComponent,
    SearchComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
