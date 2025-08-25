// src/assets/products.js
import tshirtImage from '../image/tshirt.jpg';
import jeansImage from '../image/jeans.jpeg';
import backpackImage from '../image/backpack.jpeg';
import headphonesImage from '../image/headphones.jpg';

const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    price: 19.99,
    image: tshirtImage,
    description: "A comfortable and stylish classic t-shirt made from 100% cotton.",
  },
  {
    id: 2,
    name: "Designer Jeans",
    price: 59.99,
    image: jeansImage,
    description: "High-quality, durable jeans with a modern slim fit.",
  },
  {
    id: 3,
    name: "Leather Backpack",
    price: 89.50,
    image: backpackImage,
    description: "A sleek and practical backpack, perfect for daily use or travel.",
  },
  {
    id: 4,
    name: "Wireless Headphones",
    price: 129.00,
    image: backpackImage,
    description: "Immersive sound and comfortable ear cups for an excellent listening experience.",
  },
  {
    id: 5,
    name: "New dress",
    price: 59.99,
    image: headphonesImage,
    description: "High-quality, durable jeans with a modern slim fit.",
  },
  {
    id: 6,
    name:'new pants ig',
    price: 70,
    image: backpackImage,
    description: "Stylish and comfortable pants for everyday wear.",    
  }
  
];

export default products;