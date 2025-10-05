const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const methodOverride = require('method-override');


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));



const Product = require('./models/product');
const categories = ['fruit', 'vegetables', 'dairy'];

const uri = 'mongodb://localhost:27017/farmStand'; // Replace with your actual URI
mongoose.connect(uri);

const db = mongoose.connection;

db.on('connected', () => {
  console.log('✅ Mongoose connected successfully');
});

db.on('error', (err) => {
  console.error('❌ Mongoose connection error:', err);
});

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.get('/products', async (req, res) => {
    const { category } = req.query;

    if(category) {
      const products = await Product.find({ category })
      console.log(products)
      res.render('products/index', {products, category});
    } else {
      const products = await Product.find({})
      console.log(products)
      res.render('products/index', {products, category});
    }
    
})

app.get('/products/new', (req, res) => {
  res.render('products/new', {categories});
})

app.post('/products/new', async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.redirect('/products')
})

app.get('/products/:id', async (req, res) => {
  const {id} = req.params;
  const product = await Product.findById(id);
  res.render('products/show', {product})
})

app.get('/products/:id/edit', async (req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id);
  res.render('products/edit', { product, categories });  
})

app.put('/products/:id', async (req, res) => {
  const { id } = req.params;
  const updatedProduct = await Product.findByIdAndUpdate(id, req.body);
  await updatedProduct.save();
  res.redirect(`/products/${id}`);
})

app.get('/products/:id/delete', async (req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id);
  res.render('products/delete', { product });
})

app.delete('/products/:id', async (req, res) => {
  const { id } = req.params;
  await Product.findByIdAndDelete(id);
  res.redirect(`/products`);
})

app.listen(3000, ()=> {
    console.log("APP is listening on port 3000");
})