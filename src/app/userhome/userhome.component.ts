import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DelarService } from '../service/delar.service';
import { ProductsService } from '../service/products.service';

@Component({
  selector: 'app-userhome',
  templateUrl: './userhome.component.html',
  styleUrl: './userhome.component.css'
})
export class UserhomeComponent {
  dealers: any[] = [];
  products: any[] = [];

  constructor(private service: DelarService, private router: Router,private s:ProductsService) {}

  ngOnInit() {
    
    this.dealers = this.service.getAllDealers();
    this.s.getItem().subscribe((data) => {
      this.products = data;
    });
    
  }

  
  goToDealerPage(id: number) {
    console.log("Clicked dealer id:", id);
    this.router.navigate(['dashboard/dealer', id]);
  }

}
