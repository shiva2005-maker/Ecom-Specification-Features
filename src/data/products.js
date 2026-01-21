const products =[
  {
    "id": 1,
    "title": "Samsung Galaxy M14 5G",
    "category": "Electronics",
    "brand": "Samsung",
    "price": 12999,
    "rating": 4.3,
    "stock": 25,
    "discountPercent": 10,
    "image": "https://news24online.com/wp-content/uploads/2023/04/Samsung-galaxy-M14-5G.png?w=1200&h=675",
    "description": "6.6-inch display, 5G, 6000mAh battery, 50MP camera."
  },
  {
    "id": 2,
    "title": "Apple iPhone 13",
    "category": "Electronics",
    "brand": "Apple",
    "price": 52999,
    "rating": 4.7,
    "stock": 10,
    "discountPercent": 5,
    "image": "https://www.iphonefaq.org/files/styles/large/public/iphone13.jpg",
    "description": "A15 Bionic chip, dual camera system, premium iOS experience."
  },
  {
    "id": 3,
    "title": "boAt Rockerz 255 Pro+ Bluetooth Earphones",
    "category": "Electronics",
    "brand": "boAt",
    "price": 1299,
    "rating": 4.2,
    "stock": 50,
    "discountPercent": 20,
    "image": "https://rukminim2.flixcart.com/image/480/640/xif0q/headphone/d/k/j/-original-imagzuzzxqsqjgn8.jpeg?q=90",
    "description": "Wireless neckband, fast charging, long battery backup."
  },
  {
    "id": 4,
    "title": "Sony WH-CH520 Wireless Headphones",
    "category": "Electronics",
    "brand": "Sony",
    "price": 3999,
    "rating": 4.4,
    "stock": 30,
    "discountPercent": 15,
    "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/02-16?$large360ViewerImage$",
    "description": "Lightweight headphones with long battery and clear sound."
  },
  {
    "id": 5,
    "title": "Dell Inspiron 15 Laptop",
    "category": "Electronics",
    "brand": "Dell",
    "price": 45999,
    "rating": 4.1,
    "stock": 8,
    "discountPercent": 12,
    "image": "https://m.media-amazon.com/images/I/51QMv-Hi8xL._AC_UF1000,1000_QL80_.jpg",
    "description": "15.6-inch laptop for office and student use."
  },
  {
    "id": 6,
    "title": "HP Wireless Mouse",
    "category": "Electronics",
    "brand": "HP",
    "price": 699,
    "rating": 4.0,
    "stock": 60,
    "discountPercent": 18,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Ml6EOwxipU0UvgGFHSdvclsUVdWZttK08w&s",
    "description": "Smooth wireless mouse with ergonomic grip."
  },

  {
    "id": 7,
    "title": "Men's Cotton Casual Shirt",
    "category": "Fashion",
    "brand": "Roadster",
    "price": 799,
    "rating": 4.1,
    "stock": 40,
    "discountPercent": 30,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq1MNCV0zELumY3FpRAGVOs-m8HBPOvJPZJg&s",
    "description": "Comfortable cotton shirt with regular fit."
  },
  {
    "id": 8,
    "title": "Women's Kurti Set",
    "category": "Fashion",
    "brand": "Biba",
    "price": 1499,
    "rating": 4.4,
    "stock": 20,
    "discountPercent": 25,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5XTOnZWyRACp2qGPbUitmAZ_PLrEeyz7Z7Q&s",
    "description": "Stylish kurti set for daily and festive wear."
  },
  {
    "id": 9,
    "title": "Unisex Running Shoes",
    "category": "Fashion",
    "brand": "Puma",
    "price": 2899,
    "rating": 4.3,
    "stock": 18,
    "discountPercent": 20,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTjbSkm22CwDi1to3GgZVigixSqwSP6QBoKQ&s",
    "description": "Lightweight shoes with cushioned comfort."
  },
  {
    "id": 10,
    "title": "Men's Sports T-Shirt",
    "category": "Fashion",
    "brand": "Nike",
    "price": 999,
    "rating": 4.2,
    "stock": 35,
    "discountPercent": 15,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWk03D7mxM-XPB6xYR_YOpXQOS7jZNlFPqPQ&s",
    "description": "Breathable sports tee for training and casual wear."
  },
  {
    "id": 11,
    "title": "Women's Handbag",
    "category": "Fashion",
    "brand": "Caprese",
    "price": 1799,
    "rating": 4.0,
    "stock": 15,
    "discountPercent": 10,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqCn7qFYc7JBPf3Sw1KhlgKOjgbID3XMi0eA&s",
    "description": "Elegant handbag with multiple compartments."
  },
  {
    "id": 12,
    "title": "Men's Analog Watch",
    "category": "Fashion",
    "brand": "Fossil",
    "price": 5499,
    "rating": 4.6,
    "stock": 12,
    "discountPercent": 8,
    "image": "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw702963ee/images/Titan/Catalog/1802SL11_1.jpg?sw=600&sh=600",
    "description": "Premium analog watch with leather strap."
  },

  {
    "id": 13,
    "title": "Philips Mixer Grinder 750W",
    "category": "Home & Kitchen",
    "brand": "Philips",
    "price": 3499,
    "rating": 4.3,
    "stock": 22,
    "discountPercent": 18,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUY25vzzdOwvktA9Viu0lScye0PUfcwCEjzA&s",
    "description": "Powerful mixer grinder for daily kitchen needs."
  },
  {
    "id": 14,
    "title": "Prestige Non-Stick Cookware Set",
    "category": "Home & Kitchen",
    "brand": "Prestige",
    "price": 1999,
    "rating": 4.2,
    "stock": 28,
    "discountPercent": 22,
    "image": "https://rukminim2.flixcart.com/image/480/640/xif0q/cookware-set/z/q/9/3-omega-deluxe-plus-byk-set-of-3-prestige-original-imagtzvhphyd8bmk.jpeg?q=90",
    "description": "Durable non-stick cookware set for healthy cooking."
  },
  {
    "id": 15,
    "title": "Milton Water Bottle 1L",
    "category": "Home & Kitchen",
    "brand": "Milton",
    "price": 399,
    "rating": 4.0,
    "stock": 80,
    "discountPercent": 10,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkoD1fRkYVexTAPNNx5bVnMJ4D_uQyg5pyKQ&s",
    "description": "Leak-proof bottle, perfect for office and travel."
  },
  {
    "id": 16,
    "title": "Havells Ceiling Fan",
    "category": "Home & Kitchen",
    "brand": "Havells",
    "price": 2499,
    "rating": 4.1,
    "stock": 14,
    "discountPercent": 12,
    "image": "https://images.jdmagicbox.com/quickquotes/images_main/florence-black-and-antique-brass-10854543-q7n1s.png",
    "description": "Energy efficient ceiling fan with smooth performance."
  },
  {
    "id": 17,
    "title": "Godrej Bedsheet Double Size",
    "category": "Home & Kitchen",
    "brand": "Godrej",
    "price": 699,
    "rating": 4.0,
    "stock": 34,
    "discountPercent": 20,
    "image": "https://3.imimg.com/data3/LU/GD/GLADMIN-17034730/01-jpg-500x500.png",
    "description": "Soft cotton bedsheet for comfortable sleep."
  },
  {
    "id": 18,
    "title": "Home Decorative LED Lights",
    "category": "Home & Kitchen",
    "brand": "Wipro",
    "price": 499,
    "rating": 4.2,
    "stock": 45,
    "discountPercent": 15,
    "image": "https://www.moglix.com/blog/wp-content/uploads/2016/03/decorations-awesome-home-lighting-decoration-with-blue-led-backlights-decoration-idea-in-modern-living-room-23-most-wonderful-led-lights-decorations-for-outdoor-and-indoor.jpg",
    "description": "Warm decorative LED string lights for room decor."
  },
  {
    "id": 19,
    "title": "Mamaearth Vitamin C Serum",
    "category": "Beauty",
    "brand": "Mamaearth",
    "price": 499,
    "rating": 4.4,
    "stock": 38,
    "discountPercent": 18,
    "image": "https://1mg-gumlet.s3.amazonaws.com/sku_star_content_images%2F2024-03%2F1711441428_2.jpg",
    "description": "Brightening serum with Vitamin C for glowing skin."
  },
  
  {
    "id": 20,
    "title": "Dove Shampoo 650ml",
    "category": "Beauty",
    "brand": "Dove",
    "price": 499,
    "rating": 2,
    "stock": 40,
    "discountPercent": 10,
    "image": "https://stream.jdmagicbox.com/thumbnail/mp-1qspp8yf00lggsu-dove-hair-fall-reducing-shampoo-650-ml--220049476/jd-Ott_720x540_Thumbnail.0000003.jpg",
    "description": "Strengthening shampoo for smooth and shiny hair."
  }
]



export default products
