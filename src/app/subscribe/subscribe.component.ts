import { Component } from '@angular/core';
import { SubscribeService } from '../service/subscribe.service';
import { product } from '../service/array';

@Component({
  selector: 'app-subscribe',
  templateUrl: './subscribe.component.html',
  styleUrl: './subscribe.component.css'
})
export class SubscribeComponent {
  subscribedList: any[] = [];
  

  constructor(private subscribeService: SubscribeService) {}
  
  ngOnInit() {
    this.subscribeService.getSubscribedItems().subscribe((data) => {
      console.log(data)
      this.subscribedList = data;
      
    });
  }
  
    
  


}
