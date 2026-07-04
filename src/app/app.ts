import { Component, signal, ViewChild, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './common/card/card';
import { Navbar } from './common/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Card, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  @ViewChild('temp') temp: any;
  count = 0
  mybtn(){
    console.log(this.temp);
  }

  myfun(e: any){
    console.log(e)
    this.count++;
  }
  data: any = [
  {
    imgUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    productName: "Laptop",
    price: "₹55,000"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    productName: "Smartphone",
    price: "₹18,999"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    productName: "Headphones",
    price: "₹2,499"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
    productName: "Smart Watch",
    price: "₹3,999"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
    productName: "Camera",
    price: "₹42,000"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    productName: "Tablet",
    price: "₹22,500"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400",
    productName: "Bluetooth Speaker",
    price: "₹1,999"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400",
    productName: "Keyboard",
    price: "₹899"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
    productName: "Wireless Mouse",
    price: "₹699"
  },
  {
    imgUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
    productName: "LED Monitor",
    price: "₹12,999"
  }
];
}
