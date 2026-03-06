import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DelarService } from '../service/delar.service';
import { subscribe } from 'diagnostics_channel';

@Component({
  selector: 'app-adminhome',
  templateUrl: './adminhome.component.html',
  styleUrl: './adminhome.component.css'
})
export class AdminhomeComponent {
  currentDealer: any;
  constructor(private router:Router,private adminservice:DelarService){}
  loadAdmin=localStorage.getItem('loggedin')
  
  ngOnInit(){
    if(this.loadAdmin){
      const admin=JSON.parse(this.loadAdmin);
      const vijay =admin.adminusername;
      
      const dealer = this.adminservice.getbyusername(vijay);
      console.log(vijay)
      if (dealer) {      
        console.log(`userfound: ${JSON.stringify(dealer)}`)           
        
        this.currentDealer = dealer;       
      } else {                             
        console.log('Dealer not found!');
        alert('Invalid dealer name!');
        this.router.navigateByUrl('');
      }    
      
    }
   
  }
  result:any
  deletenow(pid:any){
    this.result=this.adminservice.deleteproduct(pid)
    
  }
  
  
  
  
  
  
  
  
  
  
}
