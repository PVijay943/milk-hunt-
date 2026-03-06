import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DelarService {
  dealers = [
    {
      id: 1,
      name: 'Sree Lakshmi Dairy',
      image: '/assets/images/c1.png', // ✅ corrected path
      products: [
        { 
          name: 'Cow Milk', 
          image: 'assets/images/6.png', 
          price: '₹50/L', 
          description: 'Pure, fresh cow milk sourced from healthy cattle, perfect for daily use.'
        },
        { 
          name: 'Buffalo Milk', 
          image: '/assets/images/8.png', 
          price: '₹60/L', 
          description: 'Rich and creamy buffalo milk known for its high protein content.'
        },
        { 
          name: 'Curd', 
          image: 'assets/images/11.png', 
          price: '₹50/kg', 
          description: 'Thick, natural curd made from fresh milk for a tangy, probiotic-rich taste.'
        }
      ]
    },
    {
      id: 2,
      name: 'Krishna Farms',
      image: '/assets/images/c2.png',
      products: [
        { 
          name: 'Buffalo Milk', 
          image: 'assets/images/2.png', 
          price: '₹58/L', 
          description: 'Freshly collected buffalo milk ideal for tea, coffee, and desserts.'
        },
        { 
          name: 'Curd', 
          image: 'assets/images/11.png', 
          price: '₹80/kg', 
          description: 'Smooth and rich curd made from pure buffalo milk.'
        },
        { 
          name: 'Ghee', 
          image: 'assets/images/5.png', 
          price: '₹600/kg', 
          description: 'Aromatic homemade ghee prepared from traditional churning methods.'
        }
      ]
    },
    {
      id: 3,
      name: 'Gokul Dairy',
      image: 'assets/images/c3.png',
      products: [
        { 
          name: 'Toned Milk', 
          image: 'assets/images/1.png', 
          price: '₹55/L', 
          description: 'Light and healthy toned milk perfect for daily fitness enthusiasts.'
        },
        { 
          name: 'Cow Milk', 
          image: 'assets/images/4.png', 
          price: '₹48/L', 
          description: 'Fresh cow milk with a mild taste and natural goodness.'
        },
        { 
          name: 'A2 Milk', 
          image: 'assets/images/8.png', 
          price: '₹42/L', 
          description: 'Pure A2 milk from native cows, easily digestible and nutritious.'
        }
      ]
    }
  ];

  constructor() { }
  getAllDealers() {
    return this.dealers;
  }
  getDealerById(id: number) {
    return this.dealers.find(dealer => dealer.id == id);
  }
  getbyusername(dname:any){
    return this.dealers.find(dealer => dealer.name === dname);
  }
  addproduct(product:any){

    for(let i of this.dealers){
      i.products.push(product)
    }
  }
  deleteproduct(pname: any) {
    for (let dealer of this.dealers) {
      const index = dealer.products.findIndex((product) => product.name === pname);
      if (index !== -1) {
        dealer.products.splice(index, 1);
        break;
      }
    }
  }
  
  
  
  
}
