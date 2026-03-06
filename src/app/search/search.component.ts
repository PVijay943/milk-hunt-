import { Component, Input } from '@angular/core';
import { ProductsService } from '../service/products.service';
import { ActivatedRoute, ParamMap } from '@angular/router';


@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService
  ){}
  searchType: string = '';
  filteredProducts: any[] = [];

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const type = params.get('type');
      if (type) {
        this.searchType = type.toLowerCase(); // normalize
        this.loadProducts(this.searchType);
      }
    });
  }
  loadProducts(type: string) {
    this.productsService.addsearch(type).subscribe((results: any[]) => {
      this.filteredProducts = results;
    });
  }
  
  

}
