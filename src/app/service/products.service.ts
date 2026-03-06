import { Injectable } from '@angular/core';
import { product } from './array';
import { of } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor( ) { }
  productList:product[]=[
    {
      productId: '1',
      productType: 'milk',
      productName: 'Desi Cow Milk',
      productDescription: 'Pure desi cow milk known for its richness and high nutritional value.',
      productPrice: '60',
      productImage: '/assets/images/1.png',
      productDealer: 'Krishna Farms'
    },
    {
      productId: '2',
      productType: 'milk',
      productName: 'Jersey Cow Milk',
      productDescription: 'Thick and creamy milk from Jersey cows, ideal for coffee and desserts.',
      productPrice: '65',
      productImage: '/assets/images/2.png',
      productDealer: 'Gokul Dairy'
    },
    {
      productId: '3',
      productType: 'milk',
      productName: 'Red Sindhi Cow Milk',
      productDescription: 'Rich, high-fat milk perfect for paneer and traditional Indian sweets.',
      productPrice: '70',
      productImage: '/assets/images/3.png',
      productDealer: 'Sree Lakshmi Dairy'
    },
    {
      productId: '4',
      productType: 'milk',
      productName: 'Gir Cow Milk',
      productDescription: 'A2 quality milk from Gir cows, known for easy digestion and great taste.',
      productPrice: '80',
      productImage: '/assets/images/4.png',
      productDealer: 'Krishna Farms'
    },
    {
      productId: '5',
      productType: 'milk',
      productName: 'Sahiwal Cow Milk',
      productDescription: 'A2 milk from Sahiwal cows, rich in calcium and omega-3 fatty acids.',
      productPrice: '85',
      productImage: '/assets/images/5.png',
      productDealer: 'Gokul Dairy'
    },
    {
      productId: '6',
      productType: 'milk',
      productName: 'Murrah Buffalo Milk',
      productDescription: 'High-protein, creamy milk from Murrah buffaloes used for dairy products.',
      productPrice: '75',
      productImage: '/assets/images/6.png',
      productDealer: 'Sree Lakshmi Dairy'
    },
    {
      productId: '7',
      productType: 'milk',
      productName: 'Tharparkar Cow Milk',
      productDescription: 'Milk from Tharparkar breed cows, known for quality and digestibility.',
      productPrice: '80',
      productImage: '/assets/images/7.png',
      productDealer: 'Krishna Farms'
    },
    {
      productId: '8',
      productType: 'milk',
      productName: 'Buffalo Milk',
      productDescription: 'Nutritious milk from Red Sindhi cows with natural sweetness.',
      productPrice: '78',
      productImage: '/assets/images/8.png',
      productDealer: 'Gokul Dairy'
    },
    {
      productId: '9',
      productType: 'milk',
      productName: 'HF Cow Milk',
      productDescription: 'Milk from Holstein Friesian cows, ideal for everyday use and tea.',
      productPrice: '55',
      productImage: '/assets/images/9.png',
      productDealer: 'Sree Lakshmi Dairy'
    },
    {
      productId: '10',
      productType: 'milk',
      productName: 'A2 Cow Milk',
      productDescription: '100% A2 milk, naturally easier to digest and rich in nutrients.',
      productPrice: '90',
      productImage: '/assets/images/10.png',
      productDealer: 'Krishna Farms'
    },
  
    // 🍶 CURD PRODUCTS
    {
      productId: '11',
      productType: 'curd',
      productName: 'Desi Cow Curd',
      productDescription: 'Traditional curd made from desi cow milk with natural probiotics.',
      productPrice: '40',
      productImage: '/assets/images/11.png',
      productDealer: 'Sree Lakshmi Dairy'
    },
    {
      productId: '12',
      productType: 'curd',
      productName: 'Buffalo Curd',
      productDescription: 'Thick and creamy curd made from buffalo milk, perfect for meals.',
      productPrice: '45',
      productImage: '/assets/images/12.png',
      productDealer: 'Gokul Dairy'
    },
    {
      productId: '13',
      productType: 'curd',
      productName: 'Jersey Cow Curd',
      productDescription: 'Curd with smooth texture and rich flavor, made from Jersey cow milk.',
      productPrice: '50',
      productImage: '/assets/images/13.png',
      productDealer: 'Krishna Farms'
    },
    {
      productId: '14',
      productType: 'curd',
      productName: 'A2 Curd',
      productDescription: 'Probiotic-rich curd prepared from A2 milk for gut health.',
      productPrice: '55',
      productImage: '/assets/images/14.png',
      productDealer: 'Sree Lakshmi Dairy'
    },
    {
      productId: '15',
      productType: 'curd',
      productName: 'Organic Curd',
      productDescription: 'Natural curd made from organic milk without preservatives.',
      productPrice: '60',
      productImage: '/assets/images/15.png',
      productDealer: 'Gokul Dairy'
    },
  
    // 🧈 GHEE PRODUCTS
    {
      productId: '16',
      productType: 'ghee',
      productName: 'Desi Cow Ghee',
      productDescription: 'Pure ghee made from desi cow milk using traditional methods.',
      productPrice: '500',
      productImage: '/assets/images/16.png',
      productDealer: 'Krishna Farms'
    },
    {
      productId: '17',
      productType: 'ghee',
      productName: 'Buffalo Ghee',
      productDescription: 'Rich, aromatic ghee made from fresh buffalo milk.',
      productPrice: '480',
      productImage: '/assets/images/17.png',
      productDealer: 'Gokul Dairy'
    },
    {
      productId: '18',
      productType: 'ghee',
      productName: 'A2 Cow Ghee',
      productDescription: 'Premium ghee made from A2 milk with enhanced nutrition.',
      productPrice: '650',
      productImage: '/assets/images/18.png',
      productDealer: 'Sree Lakshmi Dairy'
    },
    {
      productId: '19',
      productType: 'ghee',
      productName: 'Gir Cow Ghee',
      productDescription: 'Traditional bilona ghee made from Gir cow milk.',
      productPrice: '700',
      productImage: '/assets/images/19.png',
      productDealer: 'Krishna Farms'
    },
    {
      productId: '20',
      productType: 'ghee',
      productName: 'Organic Ghee',
      productDescription: 'Made from organic milk, this ghee enhances immunity and flavor.',
      productPrice: '720',
      productImage: '/assets/images/20.png',
      productDealer: 'Gokul Dairy'
    },
  
    // 🧃 EXTRA MILK VARIANTS
    {
      productId: '21',
      productType: 'milk',
      productName: 'Malnad Gidda Cow Milk',
      productDescription: 'Local Karnataka breed milk known for its natural sweetness.',
      productPrice: '85',
      productImage: '/assets/images/21.png',
      productDealer: 'Sree Lakshmi Dairy'
    },
    {
      productId: '22',
      productType: 'milk',
      productName: 'Ongole Cow Milk',
      productDescription: 'Strong and nutrient-rich milk from Andhra Pradesh’s Ongole breed.',
      productPrice: '78',
      productImage: '/assets/images/22.png',
      productDealer: 'Gokul Dairy'
    },
    {
      productId: '23',
      productType: 'milk',
      productName: 'Pandharpuri Buffalo Milk',
      productDescription: 'Rich milk from Pandharpuri buffaloes, ideal for ghee making.',
      productPrice: '82',
      productImage: '/assets/images/23.png',
      productDealer: 'Krishna Farms'
    },
    {
      productId: '24',
      productType: 'milk',
      productName: 'Mehsana Buffalo Milk',
      productDescription: 'Creamy milk from Gujarat’s Mehsana buffaloes, high in fat.',
      productPrice: '88',
      productImage: '/assets/images/24.png',
      productDealer: 'Sree Lakshmi Dairy'
    },
    {
      productId: '25',
      productType: 'milk',
      productName: 'Rathi Cow Milk',
      productDescription: 'Nutritious milk from Rathi cows, a famous Rajasthan breed.',
      productPrice: '79',
      productImage: '/assets/images/25.png',
      productDealer: 'Gokul Dairy'
    }
  ]
  private searchItems: any[] = [];
  getItem(){
     return of(this.productList);
  }
  addsearch(type:any){
    return of(this.productList.filter((i)=>i.productType==type));
  }
  getSearch(){
    return this.searchItems
  }
  
}


