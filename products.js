// ===== PRODUCT DATA =====
const PRODUCTS = [
  {
    id: 1, name: "Blossom Wrap Dress",
    category: "casual",
    price: 1299, originalPrice: 1899,
    badge: "New",
    desc: "A flowy wrap dress in soft rayon fabric. Perfect for brunch, markets, or a relaxed day out. Features a V-neckline and cinching tie waist.",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80",
    sizes: ["XS","S","M","L","XL"],
    colors: ["#D4A5A5","#A5C4D4","#B5D4A5"],
    rating: 4.7, reviews: 128
  },
  {
    id: 2, name: "Midnight Satin Slip",
    category: "party",
    price: 2199, originalPrice: 3000,
    badge: "Sale",
    desc: "Luxurious satin slip dress with cowl neckline. Effortlessly elevates your evening look. Pairs beautifully with strappy heels.",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&q=80",
    sizes: ["XS","S","M","L"],
    colors: ["#1a1a2e","#8B0000","#2d4a2d"],
    rating: 4.9, reviews: 89
  },
  {
    id: 3, name: "Linen Shift Midi",
    category: "office",
    price: 1599, originalPrice: null,
    badge: "Best Seller",
    desc: "Clean-cut linen shift dress ideal for the workplace. Structured yet breathable, with a subtle A-line flare below the knee.",
    image: "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=500&q=80",
    sizes: ["S","M","L","XL","XXL"],
    colors: ["#F5F0E8","#C8B9A2","#708090"],
    rating: 4.6, reviews: 203
  },
  {
    id: 4, name: "Kalamkari Kurti Dress",
    category: "ethnic",
    price: 1899, originalPrice: 2500,
    badge: "New",
    desc: "Hand-printed Kalamkari cotton dress with traditional motifs. Festive enough for celebrations, comfortable for everyday ethnic wear.",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&q=80",
    sizes: ["S","M","L","XL"],
    colors: ["#8B4513","#2F4F4F","#800020"],
    rating: 4.8, reviews: 156
  },
  {
    id: 5, name: "Floral Sundress",
    category: "casual",
    price: 999, originalPrice: 1399,
    badge: "Sale",
    desc: "Light and breezy cotton sundress with an all-over floral print. Smocked back for the perfect fit, functional pockets.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80",
    sizes: ["XS","S","M","L","XL"],
    colors: ["#FFB6C1","#FFA07A","#98FB98"],
    rating: 4.5, reviews: 312
  },
  {
    id: 6, name: "Sequin Mini Dress",
    category: "party",
    price: 2799, originalPrice: null,
    badge: "Trending",
    desc: "All-over sequin embellished mini dress for those nights when you want to stand out. Comfortable stretch lining inside.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80",
    sizes: ["XS","S","M","L"],
    colors: ["#C0C0C0","#FFD700","#B76E79"],
    rating: 4.7, reviews: 74
  },
  {
    id: 7, name: "Ponte Pencil Dress",
    category: "office",
    price: 1799, originalPrice: 2200,
    badge: null,
    desc: "Structured ponte fabric pencil dress that flatters the figure. Knee-length cut, back slit for ease of movement.",
    image: "https://images.unsplash.com/photo-1536243298747-ea8874136d64?w=500&q=80",
    sizes: ["S","M","L","XL","XXL"],
    colors: ["#1a1a1a","#4A4A8A","#8B0000"],
    rating: 4.4, reviews: 167
  },
  {
    id: 8, name: "Bandhani Maxi Dress",
    category: "ethnic",
    price: 2299, originalPrice: 3200,
    badge: "New",
    desc: "Vibrant Bandhani tie-dye maxi dress in pure cotton. Traditional craftsmanship from Rajasthan. Perfect for festivals and weddings.",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4b3b0a?w=500&q=80",
    sizes: ["S","M","L","XL"],
    colors: ["#FF6B6B","#4ECDC4","#FFE66D"],
    rating: 4.9, reviews: 94
  }
];
