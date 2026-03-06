import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubscribeService {
  private subscribedItems: any[] = [];
  private cartItems: any[] = [];

  constructor() { }
  addSubscription(item: any) {
    this.subscribedItems.push(item);
  }
  getSubscribedItems() {
    return of(this.subscribedItems);
  }
  addcart(cart:any){
      this.cartItems.push(cart);
  }
  getcart(){
    return of(this.cartItems)
  }

}
