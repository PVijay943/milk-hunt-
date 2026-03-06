import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DelarService } from '../service/delar.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrl: './add.component.css'
})
export class AddComponent {
  productForm: FormGroup = new FormGroup("");
  constructor(private fb: FormBuilder,private service:DelarService){
    this.productForm = this.fb.group({
      productId: ['', Validators.required],
      productName: ['', Validators.required],
      productDescription: ['', Validators.required],
      productPrice: ['', Validators.required],
      productImage: ['', Validators.required],
    })
  }
  result:any;
  delres:any;
  addnow(){
   this.result= this.service.addproduct(this.productForm.value)
   alert(this.result)
   this.productForm.reset();
  }
deletenow(pid:any){
  this.delres=this.service.deleteproduct(pid)
}



}
