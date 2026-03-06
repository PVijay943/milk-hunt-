import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adimdash',
  templateUrl: './adimdash.component.html',
  styleUrl: './adimdash.component.css'
})
export class AdimdashComponent {

  sidebarOpen: boolean = false;

  
  customers: string[] = [
    'John Doe',
    'Jane Smith',
    'Michael Johnson',
    'Emily Davis',
    'Robert Brown'
  ];

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
  constructor(private router:Router){}
  data=localStorage.getItem('loggedin')
  ngOnInit(){
    
    if(!this.data){
      this.router.navigateByUrl('')
    }
    console.log(this.data)
  }
  

  logout() {
    
    localStorage.removeItem('adminLoggedIn');
    
    window.location.href = '/login';
  }
  
}
