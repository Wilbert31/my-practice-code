const mongoose = require('mongoose');

const Product = require('./models/product');

const uri = 'mongodb://localhost:27017/farmStand'; // Replace with your actual URI
mongoose.connect(uri);

const db = mongoose.connection;

db.on('connected', () => {
  console.log('✅ Mongoose connected successfully');
});

db.on('error', (err) => {
  console.error('❌ Mongoose connection error:', err);
});

// const P = new Product({
//     name: 'Ruby Grapefruit',
//     lowercase: true,
//     price: 1.98,
//     category: 'fruit'
// })

// P.save().then( p => {
//     console.log(p)
// }).catch( e => {
//     console.log(e)
// })

const seedProducts = [
  {
    name: 'Organic Apple',
    price: 1.99,
    category: 'fruit'
  },
  {
    name: 'Whole Wheat Bread',
    price: 2.49,
    category: 'dairy' // Reassigned for simplicity
  },
  {
    name: 'Almond Milk',
    price: 3.99,
    category: 'dairy'
  },
  {
    name: 'Broccoli',
    price: 1.29,
    category: 'vegetables'
  },
  {
    name: 'Chicken Breast',
    price: 5.99,
    category: 'dairy' // Reassigned for simplicity
  }
];

Product.insertMany(seedProducts)
    .then(res => {
        console.log(res);
    })
    .catch(e => {
        console.log(e);
    })