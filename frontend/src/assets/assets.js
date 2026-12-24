import logo from "./logo.svg";
import search_icon from "./search_icon.svg";
import remove_icon from "./remove_icon.svg";
import arrow_right_icon_colored from "./arrow_right_icon_colored.svg";
import star_icon from "./star_icon.svg";
import star_dull_icon from "./star_dull_icon.svg";
import cart_icon from "./cart_icon.svg";
import nav_cart_icon from "./nav_cart_icon.svg";
import add_icon from "./add_icon.svg";
import refresh_icon from "./refresh_icon.svg";
import product_list_icon from "./product_list_icon.svg";
import order_icon from "./order_icon.svg";
import upload_area from "./upload_area.png";
import profile_icon from "./profile_icon.png";
import menu_icon from "./menu_icon.svg";
import delivery_truck_icon from "./delivery_truck_icon.svg";
import leaf_icon from "./leaf_icon.svg";
import coin_icon from "./coin_icon.svg";
import box_icon from "./box_icon.svg";
import trust_icon from "./trust_icon.svg";
import black_arrow_icon from "./black_arrow_icon.svg";
import white_arrow_icon from "./white_arrow_icon.svg";
import main_banner_bg from "./main_banner_bg.png";
import main_banner_bg_sm from "./main_banner_bg_sm.png";
import bottom_banner_image from "./bottom_banner_image.png";
import bottom_banner_image_sm from "./bottom_banner_image_sm.png";
import add_address_image from "./add_address_image.svg";
import organic_vegitable_image from "./organic_vegitable_image.png";
import fresh_fruits_image from "./fresh_fruits_image.png";
import bottles_image from "./bottles_image.png";
import maggi_image from "./maggi_image.png";
import dairy_product_image from "./dairy_product_image.png";
import bakery_image from "./bakery_image.png";
import grain_image from "./grain_image.png";
import potato_image_1 from "./potato_image_1.png";
import potato_image_2 from "./potato_image_2.png";
import potato_image_3 from "./potato_image_3.png";
import potato_image_4 from "./potato_image_4.png";
import tomato_image from "./tomato_image.png";
import carrot_image from "./carrot_image.png";
import apple_image from "./apple_image.png";
import amul_milk_image from "./amul_milk_image.png";
import coca_cola_image from "./coca_cola_image.png";
import brown_bread_image from "./brown_bread_image.png";
import basmati_rice_image from "./basmati_rice_image.png";
import paneer_image from "./paneer_image.png";
import orange_image from "./orange_image.png";
import pepsi_image from "./pepsi_image.png";
import wheat_flour_image from "./wheat_flour_image.png";
import cheese_image from "./cheese_image.png";
import eggs_image from "./eggs_image.png";
import spinach_image_1 from "./spinach_image_1.png";
import onion_image_1 from "./onion_image_1.png";
import banana_image_1 from "./banana_image_1.png";
import mango_image_1 from "./mango_image_1.png";
import grapes_image_1 from "./grapes_image_1.png";
import paneer_image_2 from "./paneer_image_2.png";
import sprite_image_1 from "./sprite_image_1.png";
import fanta_image_1 from "./fanta_image_1.png";
import seven_up_image_1 from "./seven_up_image_1.png";
import top_ramen_image from "./top_ramen_image.png";
import knorr_soup_image from "./knorr_soup_image.png";
import yippee_image from "./yippee_image.png";
import maggi_oats_image from "./maggi_oats_image.png";
import butter_croissant_image from "./butter_croissant_image.png";
import chocolate_cake_image from "./chocolate_cake_image.png";
import whole_wheat_bread_image from "./whole_wheat_bread_image.png";
import vanilla_muffins_image from "./vanilla_muffins_image.png";
import quinoa_image from "./quinoa_image.png";
import brown_rice_image from "./brown_rice_image.png";
import barley_image from "./barley_image.png";

export const assets = {
  logo,
  search_icon,
  remove_icon,
  arrow_right_icon_colored,
  star_icon,
  star_dull_icon,
  cart_icon,
  nav_cart_icon,
  add_icon,
  refresh_icon,
  product_list_icon,
  order_icon,
  upload_area,
  profile_icon,
  menu_icon,
  delivery_truck_icon,
  leaf_icon,
  coin_icon,
  trust_icon,
  black_arrow_icon,
  white_arrow_icon,
  main_banner_bg,
  main_banner_bg_sm,
  bottom_banner_image,
  bottom_banner_image_sm,
  add_address_image,
  box_icon,
};

export const categories = [
  {
    text: "Organic veggies",
    path: "Vegetables",
    image: organic_vegitable_image,
    bgColor: "#FEF6DA",
  },
  {
    text: "Fresh Fruits",
    path: "Fruits",
    image: fresh_fruits_image,
    bgColor: "#FEE0E0",
  },
  {
    text: "Cold Drinks",
    path: "Drinks",
    image: bottles_image,
    bgColor: "#F0F5DE",
  },
  {
    text: "Instant Food",
    path: "Instant",
    image: maggi_image,
    bgColor: "#E1F5EC",
  },
  {
    text: "Dairy Products",
    path: "Dairy",
    image: dairy_product_image,
    bgColor: "#FEE6CD",
  },
  {
    text: "Bakery & Breads",
    path: "Bakery",
    image: bakery_image,
    bgColor: "#E0F6FE",
  },
  {
    text: "Grains & Cereals",
    path: "Grains",
    image: grain_image,
    bgColor: "#F1E3F9",
  },
];

export const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { text: "Home", url: "#" },
      { text: "Best Sellers", url: "#" },
      { text: "Offers & Deals", url: "#" },
      { text: "Contact Us", url: "#" },
      { text: "FAQs", url: "#" },
    ],
  },
  {
    title: "Need help?",
    links: [
      { text: "Delivery Information", url: "#" },
      { text: "Return & Refund Policy", url: "#" },
      { text: "Payment Methods", url: "#" },
      { text: "Track your Order", url: "#" },
      { text: "Contact Us", url: "#" },
    ],
  },
  {
    title: "Follow Us",
    links: [
      { text: "Instagram", url: "#" },
      { text: "Twitter", url: "#" },
      { text: "Facebook", url: "#" },
      { text: "YouTube", url: "#" },
    ],
  },
];

export const features = [
  {
    icon: delivery_truck_icon,
    title: "Fastest Delivery",
    description: "Groceries delivered in under 30 minutes.",
  },
  {
    icon: leaf_icon,
    title: "Freshness Guaranteed",
    description: "Fresh produce straight from the source.",
  },
  {
    icon: coin_icon,
    title: "Affordable Prices",
    description: "Quality groceries at unbeatable prices.",
  },
  {
    icon: trust_icon,
    title: "Trusted by Thousands",
    description: "Loved by 10,000+ happy customers.",
  },
];

export const dummyProducts = [
  // Vegetables
  {
    _id: "64d3fa2b5e9e3c1a1c7e92f6",
    name: "Potato 500g",
    category: "Vegetables",
    price: 25,
    offerPrice: 20,
    image: [potato_image_1, potato_image_2, potato_image_3, potato_image_4],
    description: [
      "Fresh and organic",
      "Rich in carbohydrates",
      "Ideal for curries and fries",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e92f5",
    name: "Tomato 1 kg",
    category: "Vegetables",
    price: 40,
    offerPrice: 35,
    image: [tomato_image],
    description: [
      "Juicy and ripe",
      "Rich in Vitamin C",
      "Perfect for salads and sauces",
      "Farm fresh quality",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e92f7",
    name: "Carrot 500g",
    category: "Vegetables",
    price: 30,
    offerPrice: 28,
    image: [carrot_image],
    description: [
      "Sweet and crunchy",
      "Good for eyesight",
      "Ideal for juices and salads",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e92f8",
    name: "Spinach 500g",
    category: "Vegetables",
    price: 18,
    offerPrice: 15,
    image: [spinach_image_1],
    description: [
      "Rich in iron",
      "High in vitamins",
      "Perfect for soups and salads",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e92f9",
    name: "Onion 500g",
    category: "Vegetables",
    price: 22,
    offerPrice: 19,
    image: [onion_image_1],
    description: [
      "Fresh and pungent",
      "Perfect for cooking",
      "A kitchen staple",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Fruits
  {
    _id: "64d3fa2b5e9e3c1a1c7e92fa",
    name: "Apple 1 kg",
    category: "Fruits",
    price: 120,
    offerPrice: 110,
    image: [apple_image],
    description: [
      "Crisp and juicy",
      "Rich in fiber",
      "Boosts immunity",
      "Perfect for snacking and desserts",
      "Organic and farm fresh",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e92fb",
    name: "Orange 1 kg",
    category: "Fruits",
    price: 80,
    offerPrice: 75,
    image: [orange_image],
    description: [
      "Juicy and sweet",
      "Rich in Vitamin C",
      "Perfect for juices and salads",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e92fc",
    name: "Banana 1 kg",
    category: "Fruits",
    price: 50,
    offerPrice: 45,
    image: [banana_image_1],
    description: [
      "Sweet and ripe",
      "High in potassium",
      "Great for smoothies and snacking",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e92fd",
    name: "Mango 1 kg",
    category: "Fruits",

    price: 150,
    offerPrice: 140,
    image: [mango_image_1],
    description: [
      "Sweet and flavorful",
      "Perfect for smoothies and desserts",
      "Rich in Vitamin A",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e92fe",
    name: "Grapes 500g",
    category: "Fruits",
    price: 70,
    offerPrice: 65,
    image: [grapes_image_1],
    description: [
      "Fresh and juicy",
      "Rich in antioxidants",
      "Perfect for snacking and fruit salads",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Dairy
  {
    _id: "64d3fa2b5e9e3c1a1c7e92ff",
    name: "Amul Milk 1L",
    category: "Dairy",
    price: 60,
    offerPrice: 55,
    image: [amul_milk_image],
    description: [
      "Pure and fresh",
      "Rich in calcium",
      "Ideal for tea, coffee, and desserts",
      "Trusted brand quality",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9300",
    name: "Paneer 200g",
    category: "Dairy",
    price: 90,
    offerPrice: 85,
    image: [paneer_image],
    description: [
      "Soft and fresh",
      "Rich in protein",
      "Ideal for curries and snacks",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9301",
    name: "Eggs 12 pcs",
    category: "Dairy",
    price: 90,
    offerPrice: 85,
    image: [eggs_image],
    description: [
      "Farm fresh",
      "Rich in protein",
      "Ideal for breakfast and baking",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9302",
    name: "Paneer 200g",
    category: "Dairy",
    price: 90,
    offerPrice: 85,
    image: [paneer_image_2],
    description: [
      "Soft and fresh",
      "Rich in protein",
      "Ideal for curries and snacks",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9303",
    name: "Cheese 200g",
    category: "Dairy",
    price: 140,
    offerPrice: 130,
    image: [cheese_image],
    description: [
      "Creamy and delicious",
      "Perfect for pizzas and sandwiches",
      "Rich in calcium",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Drinks
  {
    _id: "64d3fa2b5e9e3c1a1c7e9304",
    name: "Coca-Cola 1.5L",
    category: "Drinks",
    price: 80,
    offerPrice: 75,
    image: [coca_cola_image],
    description: [
      "Refreshing and fizzy",
      "Perfect for parties and gatherings",
      "Best served chilled",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9305",
    name: "Pepsi 1.5L",
    category: "Drinks",
    price: 78,
    offerPrice: 73,
    image: [pepsi_image],
    description: [
      "Chilled and refreshing",
      "Perfect for celebrations",
      "Best served cold",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9306",
    name: "Sprite 1.5L",
    category: "Drinks",
    price: 79,
    offerPrice: 74,
    image: [sprite_image_1],
    description: [
      "Refreshing citrus taste",
      "Perfect for hot days",
      "Best served chilled",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9307",
    name: "Fanta 1.5L",
    category: "Drinks",
    price: 77,
    offerPrice: 72,
    image: [fanta_image_1],
    description: [
      "Sweet and fizzy",
      "Great for parties and gatherings",
      "Best served cold",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9308",
    name: "7 Up 1.5L",
    category: "Drinks",
    price: 76,
    offerPrice: 71,
    image: [seven_up_image_1],
    description: [
      "Refreshing lemon-lime flavor",
      "Perfect for refreshing",
      "Best served chilled",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Grains
  {
    _id: "64d3fa2b5e9e3c1a1c7e9309",
    name: "Basmati Rice 5kg",
    category: "Grains",
    price: 550,
    offerPrice: 520,
    image: [basmati_rice_image],
    description: [
      "Long grain and aromatic",
      "Perfect for biryani and pulao",
      "Premium quality",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9311",
    name: "Wheat Flour 5kg",
    category: "Grains",
    price: 250,
    offerPrice: 230,
    image: [wheat_flour_image],
    description: [
      "High-quality whole wheat",
      "Soft and fluffy rotis",
      "Rich in nutrients",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9321",
    name: "Organic Quinoa 500g",
    category: "Grains",
    price: 450,
    offerPrice: 420,
    image: [quinoa_image],
    description: [
      "High in protein and fiber",
      "Gluten-free",
      "Rich in vitamins and minerals",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9331",
    name: "Brown Rice 1kg",
    category: "Grains",
    price: 120,
    offerPrice: 110,
    image: [brown_rice_image],
    description: [
      "Whole grain and nutritious",
      "Helps in weight management",
      "Good source of magnesium",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9341",
    name: "Barley 1kg",
    category: "Grains",
    price: 150,
    offerPrice: 140,
    image: [barley_image],
    description: [
      "Rich in fiber",
      "Helps improve digestion",
      "Low in fat and cholesterol",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Bakery
  {
    _id: "64d3fa2b5e9e3c1a1c7e9351",
    name: "Brown Bread 400g",
    category: "Bakery",
    price: 40,
    offerPrice: 35,
    image: [brown_bread_image],
    description: [
      "Soft and healthy",
      "Made from whole wheat",
      "Ideal for breakfast and sandwiches",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9361",
    name: "Butter Croissant 100g",
    category: "Bakery",
    price: 50,
    offerPrice: 45,
    image: [butter_croissant_image],
    description: [
      "Flaky and buttery",
      "Freshly baked",
      "Perfect for breakfast or snacks",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9371",
    name: "Chocolate Cake 500g",
    category: "Bakery",
    price: 350,
    offerPrice: 325,
    image: [chocolate_cake_image],
    description: [
      "Rich and moist",
      "Made with premium cocoa",
      "Ideal for celebrations and parties",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9381",
    name: "Whole Bread 400g",
    category: "Bakery",
    price: 45,
    offerPrice: 40,
    image: [whole_wheat_bread_image],
    description: [
      "Healthy and nutritious",
      "Made with whole wheat flour",
      "Ideal for sandwiches and toast",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "64d3fa2b5e9e3c1a1c7e9991",
    name: "Vanilla Muffins 6 pcs",
    category: "Bakery",
    price: 100,
    offerPrice: 90,
    image: [vanilla_muffins_image],
    description: [
      "Soft and fluffy",
      "Perfect for a quick snack",
      "Made with real vanilla",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },

  // Instant
  {
    _id: "7a1f2b3c4d5e6f708192a3b4",
    name: "Maggi Noodles 280g",
    category: "Instant",

    price: 55,
    offerPrice: 50,
    image: [maggi_image],
    description: [
      "Instant and easy to cook",
      "Delicious taste",
      "Popular among kids and adults",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "7a1f2b3c4d5e6f708192a3b3",
    name: "Top Ramen 270g",
    category: "Instant",
    price: 45,
    offerPrice: 40,
    image: [top_ramen_image],
    description: [
      "Quick and easy to prepare",
      "Spicy and flavorful",
      "Loved by college students and families",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "7a1f2b3c4d5e6f708192a3b2",
    name: "Knorr Cup Soup 70g",
    category: "Instant",
    price: 35,
    offerPrice: 30,
    image: [knorr_soup_image],
    description: [
      "Convenient for on-the-go",
      "Healthy and nutritious",
      "Variety of flavors",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "7a1f2b3c4d5e6f708192a3b1",
    name: "Yippee Noodles 260g",
    category: "Instant",
    price: 50,
    offerPrice: 45,
    image: [yippee_image],
    description: [
      "Non-fried noodles for healthier choice",
      "Tasty and filling",
      "Convenient for busy schedules",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  {
    _id: "7a1f2b3c4d5e6f708192a3b5",
    name: "Oats Noodles 72g",
    category: "Instant",
    price: 40,
    offerPrice: 35,
    image: [maggi_oats_image],
    description: [
      "Healthy alternative with oats",
      "Good for digestion",
      "Perfect for breakfast or snacks",
    ],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  },
  ...[
    // Extra Organic Veggies (12 items)
    ["Fresh Broccoli 400g", "Vegetables", 65, 52, organic_vegitable_image, "Crisp green florets rich in fiber and vitamins"],
    ["Red Bell Pepper 250g", "Vegetables", 55, 45, tomato_image, "Sweet crunchy capsicum ideal for salads and stir-fry"],
    ["Green Capsicum 500g", "Vegetables", 45, 36, organic_vegitable_image, "Fresh farm-picked green bell peppers"],
    ["Cucumber 500g", "Vegetables", 30, 24, organic_vegitable_image, "Cool hydrating cucumbers for daily salads"],
    ["Cauliflower 1 pc", "Vegetables", 48, 38, organic_vegitable_image, "Clean white florets ready for curries and roasting"],
    ["Green Peas 500g", "Vegetables", 60, 48, spinach_image_1, "Sweet tender green peas packed with plant protein"],
    ["French Beans 250g", "Vegetables", 38, 30, spinach_image_1, "Crisp trimmed green beans for healthy sides"],
    ["Sweet Corn 2 pcs", "Vegetables", 50, 40, carrot_image, "Juicy golden sweet corn cobs"],
    ["Beetroot 500g", "Vegetables", 42, 34, onion_image_1, "Earthy red beets great for juices and salads"],
    ["Garlic 250g", "Vegetables", 70, 58, onion_image_1, "Aromatic garlic bulbs for everyday cooking"],
    ["Ginger 250g", "Vegetables", 55, 44, potato_image_1, "Fresh spicy ginger root for tea and curries"],
    ["Coriander Leaves 100g", "Vegetables", 20, 15, spinach_image_1, "Fragrant fresh cilantro bunch"],

    // Extra Fresh Fruits (12 items)
    ["Pomegranate 500g", "Fruits", 140, 115, apple_image, "Ruby red juicy arils rich in antioxidants"],
    ["Watermelon 1 pc", "Fruits", 90, 72, fresh_fruits_image, "Sweet refreshing summer watermelon"],
    ["Papaya 1 pc", "Fruits", 65, 52, mango_image_1, "Ripe tropical papaya great for digestion"],
    ["Pineapple 1 pc", "Fruits", 85, 68, orange_image, "Tangy sweet golden pineapple"],
    ["Kiwi 3 pcs", "Fruits", 120, 95, fresh_fruits_image, "Vitamin C rich imported green kiwis"],
    ["Strawberry Pack 250g", "Fruits", 150, 118, apple_image, "Sweet handpicked farm strawberries"],
    ["Guava 500g", "Fruits", 55, 44, fresh_fruits_image, "Crunchy vitamin-rich fresh guavas"],
    ["Sweet Lime (Mosambi) 1 kg", "Fruits", 80, 64, orange_image, "Juicy citrus mosambi ideal for fresh juice"],
    ["Pear 500g", "Fruits", 110, 88, fresh_fruits_image, "Soft sweet pears rich in dietary fiber"],
    ["Dragon Fruit 1 pc", "Fruits", 130, 105, grapes_image_1, "Exotic antioxidant-rich dragon fruit"],
    ["Blueberries 125g", "Fruits", 220, 179, grapes_image_1, "Fresh plump blueberries for smoothies and bowls"],
    ["Avocado 1 pc", "Fruits", 145, 119, fresh_fruits_image, "Creamy ripe avocado rich in healthy fats"],

    // Extra Cold Drinks (12 items)
    ["Thums Up 750ml", "Drinks", 45, 40, coca_cola_image, "Strong fizzy cola refreshment"],
    ["Limca 750ml", "Drinks", 45, 39, seven_up_image_1, "Zesty lemon-lime sparkling drink"],
    ["Maaza Mango 1.2L", "Drinks", 75, 65, fanta_image_1, "Thick Alphonso mango fruit drink"],
    ["Slice Mango 1L", "Drinks", 70, 60, fanta_image_1, "Rich pulpy mango beverage"],
    ["Mirinda Orange 750ml", "Drinks", 45, 38, fanta_image_1, "Tangy orange fizzy soda"],
    ["Mountain Dew 750ml", "Drinks", 45, 40, sprite_image_1, "Bold citrus energy refreshment"],
    ["Red Bull Energy 250ml", "Drinks", 125, 110, pepsi_image, "Vitalizes body and mind"],
    ["Tropicana Orange Juice 1L", "Drinks", 130, 108, fanta_image_1, "100% pure pressed orange juice"],
    ["Real Mixed Fruit Juice 1L", "Drinks", 125, 105, bottles_image, "Blend of 9 nutritious fruits"],
    ["Appy Fizz 600ml", "Drinks", 40, 35, coca_cola_image, "Sparkling apple juice drink"],
    ["Amul Lassi Rose 200ml", "Drinks", 25, 22, bottles_image, "Chilled refreshing rose lassi"],
    ["Coconut Water 200ml", "Drinks", 45, 38, seven_up_image_1, "Natural hydrating tender coconut water"],

    // Extra Instant Food (12 items)
    ["Maggi Masala 6-Pack 420g", "Instant", 90, 78, maggi_image, "Family pack 2-minute masala noodles"],
    ["Top Ramen Curry 280g", "Instant", 56, 48, top_ramen_image, "Rich curry flavored instant noodles"],
    ["Knorr Tomato Soup 53g", "Instant", 60, 50, knorr_soup_image, "Creamy classic tomato soup mix"],
    ["MTR Instant Poha 180g", "Instant", 55, 46, maggi_oats_image, "Ready-in-3-minutes traditional breakfast poha"],
    ["MTR Upma Mix 200g", "Instant", 58, 49, maggi_oats_image, "Soft fluffy South Indian upma mix"],
    ["Haldiram Dal Makhani 300g", "Instant", 120, 99, yippee_image, "Heat-and-eat rich creamy dal makhani"],
    ["ACT II Butter Popcorn 90g", "Instant", 35, 30, maggi_image, "Hot movie-style buttery popcorn in 3 mins"],
    ["Quaker Instant Oats 400g", "Instant", 95, 79, maggi_oats_image, "Quick-cooking heart-healthy rolled oats"],
    ["Ching's Schezwan Noodles 240g", "Instant", 65, 55, top_ramen_image, "Spicy desi-Chinese Schezwan noodles"],
    ["Sunfeast Pasta Treat 70g", "Instant", 32, 27, yippee_image, "Creamy cheesy instant macaroni pasta"],
    ["Kellogg's Corn Flakes 475g", "Instant", 195, 165, maggi_oats_image, "Crispy golden breakfast cereal"],
    ["MTR Masala Oats 300g", "Instant", 110, 92, maggi_oats_image, "Savory spiced oats for quick meals"],

    // Extra Dairy Products (12 items)
    ["Amul Taaza Toned Milk 1L", "Dairy", 72, 66, amul_milk_image, "UHT treated fresh toned milk"],
    ["Amul Butter 500g", "Dairy", 285, 260, cheese_image, "Utterly butterly delicious salted butter"],
    ["Amul Fresh Cream 250ml", "Dairy", 75, 65, amul_milk_image, "Rich smooth cooking and dessert cream"],
    ["Mother Dairy Curd 400g", "Dairy", 42, 36, dairy_product_image, "Thick creamy probiotic dahi"],
    ["Amul Mozzarella Cheese 200g", "Dairy", 135, 115, cheese_image, "Stretchy diced pizza mozzarella"],
    ["Amul Pure Ghee 500ml", "Dairy", 340, 299, dairy_product_image, "Aromatic granular cow ghee"],
    ["Greek Yogurt Blueberry 150g", "Dairy", 65, 55, dairy_product_image, "High-protein creamy Greek yogurt"],
    ["Malai Paneer 400g", "Dairy", 180, 155, paneer_image_2, "Ultra-soft fresh cottage cheese cubes"],
    ["Cheddar Cheese Block 200g", "Dairy", 190, 160, cheese_image, "Aged sharp cheddar cheese"],
    ["Amul Buttermilk 500ml", "Dairy", 25, 22, amul_milk_image, "Spiced cooling chaas"],
    ["Farm Fresh Brown Eggs 6 pcs", "Dairy", 78, 65, eggs_image, "Protein-rich free-range brown eggs"],
    ["Condensed Milk 400g", "Dairy", 145, 125, dairy_product_image, "Sweetened milk for desserts and baking"],

    // Extra Bakery & Breads (12 items)
    ["Garlic Bread Loaf 200g", "Bakery", 65, 54, brown_bread_image, "Herb-infused crispy garlic bread"],
    ["Multigrain Bread 400g", "Bakery", 58, 48, whole_wheat_bread_image, "7-grain nutritious sliced bread"],
    ["Burger Buns 4 pcs", "Bakery", 45, 38, butter_croissant_image, "Soft sesame-topped burger buns"],
    ["Pav Buns 6 pcs", "Bakery", 35, 29, brown_bread_image, "Fluffy fresh ladi pav"],
    ["Blueberry Muffins 4 pcs", "Bakery", 130, 108, vanilla_muffins_image, "Moist bakery muffins burst with berries"],
    ["Chocolate Chip Cookies 200g", "Bakery", 110, 89, chocolate_cake_image, "Crunchy cookies loaded with choco chips"],
    ["Pizza Base 2 pcs", "Bakery", 48, 40, whole_wheat_bread_image, "Ready-to-bake soft pizza crusts"],
    ["Cinnamon Roll 2 pcs", "Bakery", 95, 78, butter_croissant_image, "Warm glazed cinnamon pastry rolls"],
    ["Almond Croissant 2 pcs", "Bakery", 120, 99, butter_croissant_image, "Flaky French pastry with toasted almonds"],
    ["Red Velvet Pastry 150g", "Bakery", 115, 95, chocolate_cake_image, "Rich cream-cheese frosted slice"],
    ["Fruit Cake Loaf 250g", "Bakery", 140, 118, vanilla_muffins_image, "Classic tea-time candied fruit cake"],
    ["Milk Rusk Toast 300g", "Bakery", 60, 50, brown_bread_image, "Crispy baked cardamom milk rusks"],

    // Extra Grains & Cereals (12 items)
    ["Toor Dal 1 kg", "Grains", 165, 139, grain_image, "Unpolished protein-rich split pigeon peas"],
    ["Moong Dal Yellow 1 kg", "Grains", 155, 129, grain_image, "Easy-to-digest split yellow moong"],
    ["Chana Dal 1 kg", "Grains", 120, 99, grain_image, "Nutritious split Bengal gram"],
    ["Masoor Dal Red 1 kg", "Grains", 130, 108, grain_image, "Quick-cooking red lentils"],
    ["Kabuli Chana 1 kg", "Grains", 170, 145, barley_image, "Large white chickpeas for chole and hummus"],
    ["Rajma Chitra 1 kg", "Grains", 160, 135, brown_rice_image, "Creamy speckled kidney beans"],
    ["Sooji (Semolina) 500g", "Grains", 42, 35, wheat_flour_image, "Fine roasted rava for upma and halwa"],
    ["Besan (Gram Flour) 1 kg", "Grains", 115, 95, wheat_flour_image, "100% pure chana dal flour"],
    ["Poha Thick 1 kg", "Grains", 75, 62, basmati_rice_image, "Fluffy flattened rice flakes"],
    ["Sona Masoori Rice 5 kg", "Grains", 360, 310, basmati_rice_image, "Lightweight aromatic everyday rice"],
    ["Chia Seeds 250g", "Grains", 160, 129, quinoa_image, "Omega-3 rich superfood chia seeds"],
    ["Flax Seeds 250g", "Grains", 95, 78, quinoa_image, "Roasted fiber-rich golden flax seeds"],
  ].map(([name, category, price, offerPrice, img, desc], idx) => ({
    _id: `sweetmart_cat_${idx + 1}`,
    name,
    category,
    price,
    offerPrice,
    image: [img],
    description: [desc, "100% quality checked by GroNest", "Fresh stock available"],
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
    inStock: true,
  })),
];

export const dummyAddress = [
  {
    _id: "67b5b9e54ea97f71bbc196a0",
    userId: "67b5880e4d09769c5ca61644",
    firstName: "Basi",
    lastName: "Kumar",
    email: "user.basi.kumar@gmail.com",
    street: "Street 123",
    city: "Main City",
    state: "New York",
    zipcode: 123456,
    country: "IN",
    phone: "1234567890",
  },
];

export const dummyOrders = [
  {
    _id: "67e2589a8f87e63366786400",
    userId: "67b5880e4d09769c5ca61644",
    items: [
      {
        product: dummyProducts[3],
        quantity: 2,
        _id: "67e2589a8f87e63366786401",
      },
    ],
    amount: 89,
    address: dummyAddress[0],
    status: "Order Placed",
    paymentType: "Online",
    isPaid: true,
    createdAt: "2025-03-25T07:17:46.018Z",
    updatedAt: "2025-03-25T07:18:13.103Z",
  },
  {
    _id: "67e258798f87e633667863f2",
    userId: "67b5880e4d09769c5ca61644",
    items: [
      {
        product: dummyProducts[0],
        quantity: 1,
        _id: "67e258798f87e633667863f3",
      },
      {
        product: dummyProducts[1],
        quantity: 1,
        _id: "67e258798f87e633667863f4",
      },
    ],
    amount: 43,
    address: dummyAddress[0],
    status: "Order Placed",
    paymentType: "COD",
    isPaid: false,
    createdAt: "2025-03-25T07:17:13.068Z",
    updatedAt: "2025-03-25T07:17:13.068Z",
  },
];
