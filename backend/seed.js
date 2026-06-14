const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@myfrido.com',
      password: hashedPassword,
      role: 'admin'
    });

    const products = [
      {
        name: 'Frido Ultimate Pro Seat Cushion',
        description: 'Premium orthopedic memory foam seat cushion designed for tailbone, coccyx, hip, and lower back pain relief. Perfect for office chairs and car seats.',
        price: 1850.00,
        category: 'Seating',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.6,
        numReviews: 128
      },
      {
        name: 'Frido Ergonomic Lumbar Support Pillow',
        description: 'Premium lumbar support memory foam pillow for office chairs. Designed to improve posture, provide back pain relief, and ensure day-long sitting comfort.',
        price: 1499.00,
        category: 'Seating',
        stock: 35,
        imageUrl: '/lumbar_support_pillow.png',
        ratings: 4.8,
        numReviews: 142
      },
      {
        name: 'Frido Comfort Insoles',
        description: 'Everyday dual-gel insoles with arch support. Reduces pressure on heels and feet, making walking and standing extremely comfortable.',
        price: 599.00,
        category: 'Footwear',
        stock: 100,
        imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.4,
        numReviews: 210
      },
      {
        name: 'Frido Orthotics Posture Corrector',
        description: 'Premium lightweight posture corrector belt for men and women. Helps align your shoulders and spine for a healthier posture.',
        price: 899.00,
        category: 'Orthotics',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ratings: 4.3,
        numReviews: 76
      }
    ];

    await Product.insertMany(products);
    
    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();
