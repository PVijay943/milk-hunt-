import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm:FormGroup=new FormGroup("");

    constructor(private fb:FormBuilder,private router:Router){
      this.loginForm=this.fb.group({
        username:['',Validators.required],
        password:['',Validators.required],
        adminusername:['',Validators.required],
        adminpassword:['',Validators.required]
      })
    }
    pwd:any
    

    checkuser(){
      this.pwd=this.loginForm.value.password;
      if( this.pwd=="12345"){
        alert("success")
        this.router.navigateByUrl("dashboard/home")
        localStorage.setItem("loggedin",JSON.stringify(this.loginForm.value))
      }
      else{
        alert('failed')
      }
      
      

    }
    checkadmin(){
      if( this.loginForm.value.adminpassword=="abcd"){
        alert("success")
        this.router.navigateByUrl("admindashboard/adminhome")
        localStorage.setItem("loggedin",JSON.stringify(this.loginForm.value))
      }
      else{
        alert('failed')
      }

    }


}
