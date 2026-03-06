import { Component } from '@angular/core';
import { SubscribeService } from '../service/subscribe.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cartList:any[]=[]
  subscribedList: any[] = [];
  constructor(private cartService: SubscribeService) {}
  ngOnInit() {
    this.cartService.getcart().subscribe(data=>{
      this.cartList=data;
    })
    this.cartService.getSubscribedItems().subscribe((data1) => {
      
      this.subscribedList = data1
    });

  }
  onSubscribe(product: any) {
    this.cartService.addSubscription(product);
    alert(`product added to subscriptions!`);
  }


}
