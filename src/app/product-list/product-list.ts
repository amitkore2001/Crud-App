import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule,FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  pid!:any;
  pname!:any;
  pprice!:any;
  productlist:Product[]=[]
  btn_name:string='add product'
  addproduct(){
    if(this.btn_name=='add product'){
      this.productlist.push({id:this.pid,name:this.pname,price:this.pprice})
  }

  else if(this.btn_name=='update product'){
    for(let i=0;i<this.productlist.length;i++){
      if(this.productlist[i].id==this.pid){
        this.productlist[i].name=this.pname
        this.productlist[i].price=this.pprice

        this.btn_name='add product'
      }
  
    }
  }
  this.clearFields();
    }
  deleteProduct(p:Product){
    for(let i=0;i<this.productlist.length;i++){
      if(this.productlist[i].id==p.id){
        this.productlist.splice(i,1)
      }
    }
  }
  clearFields(){
    this.pid=""
    this.pname=""
    this.pprice=""
  }
  editProduct(p:Product){
    this.pid=p.id;
    this.pname=p.name;
    this.pprice=p.price;
    this.btn_name='update product'
  }
}
class Product{
  id?:number;
  name?:string;
  price?:number
}