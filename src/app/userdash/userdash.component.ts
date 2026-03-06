import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { product } from '../service/array';
import { ProductsService } from '../service/products.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Search } from 'lucide-react';

@Component({
  selector: 'app-userdash',
  templateUrl: './userdash.component.html',
  styleUrl: './userdash.component.css'
})
export class UserdashComponent {
  searchForm:FormGroup=new FormGroup("");
  sidebarOpen = false;
  searchQuery: string = '';
  searchResults: product[] = [];
  showSearchResults: boolean = false;
  constructor(
    private router: Router,private fb:FormBuilder,
    private productsService: ProductsService
  ) {
    this.searchForm=this.fb.group({
      search:['']
    })
  }
  data=localStorage.getItem('loggedin')
  ngOnInit(){
    const data=localStorage.getItem('loggedin')
    if(!data){
      this.router.navigateByUrl('')
    }
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
  
  
  onsearch(){
    const searchTerm = this.searchForm.get('search')?.value.trim().toLowerCase();

    if (searchTerm) {
      
      this.router.navigate(['dashboard/search', searchTerm]);
    }

  }
  
  signOut() {
    alert('You have signed out successfully!');
    this.router.navigate(['/']);
  }
  
}


