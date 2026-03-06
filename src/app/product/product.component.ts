import { Component } from '@angular/core';
import { product } from '../service/array';
import { ProductsService } from '../service/products.service';
import { SubscribeService } from '../service/subscribe.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
    milk:any;
    

    constructor(private service:ProductsService,private subscribeService: SubscribeService){}
    ngOnInit(){
      this.service.getItem().subscribe(data=>{
        this.milk=data;

      })
    }
    onSubscribe(product: any) {
      this.subscribeService.addSubscription(product);
      alert(`product added to subscriptions!`);
    }
    oncart(c:any){
      this.subscribeService.addcart(c);
      alert('product is added to cart')
    }
    
}


