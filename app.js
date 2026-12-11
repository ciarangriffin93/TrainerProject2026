// load express
const express = require('express');

// load handlebars
const exphbs = require('express-handlebars');

const compression = require('compression');


// instantiate express
const app = express();

const PORT = 3000;

// configure express to use handlebars as templating engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',

    // use this layout by default
    defaultLayout: 'default',

    // set location of layouts
    layoutsDir: 'views/layouts',

    // set location of partials
    partialsDir: 'views/partials',

    // helpers are small functions you can call from a template
    helpers: {
      euro: (amount) => '€' + Number(amount).toFixed(2),
    },
  })
);

// load the product catalogue from a JSON file
const products = require('./data/products.json');

// set the view engine to handlebars
app.set('view engine', 'hbs');

// where to find all of the views
app.set('views', 'views');

// where to find static files - CSS, images, JS
app.use(compression());
app.use(express.static('public'));


// HOME PAGE
app.get('/', (req, res) => {

  const state = {
    home: true
  };

  const head = {
    title: 'Home - StepUp'
  };

  res.render('index', { state, head });

  console.log('home');
});


// ABOUT US PAGE
app.get('/about', (req, res) => {

  const state = {
    about: true
  };

  const head = {
    title: 'About Us - StepUp'
  };

  res.render('about', { state, head });

  console.log('about');
});


// CONTACT PAGE
app.get('/contact', (req, res) => {

  const state = {
    contact: true
  };

  const head = {
    title: 'Contact - StepUp'
  };

  res.render('contact', { state, head });

  console.log('contact');
});


// SHOP PAGE - lists every product
app.get('/shop', (req, res) => {

  const state = {
    shop: true
  };

  const head = {
    title: 'Shop - StepUp'
  };

  // pass the whole products array to the shop view
  res.render('shop', { state, head, products });

  console.log('shop');
});


// PRODUCT DETAIL PAGE
app.get('/product/:id', (req, res) => {

  // find the product whose ID matches the URL
  const product = products.find((p) => p.id === req.params.id);

  // no match - send a 404 page instead
  if (!product) {

    const head = {
      title: 'Product Not Found - StepUp'
    };

    return res.status(404).render('404', { head });
  }

  const state = {
    shop: true
  };

  const head = {
    title: product.name + ' - StepUp'
  };

  res.render('product', { state, head, product });

  console.log('product:', product.name);
});


// CART PAGE
app.get('/cart', (req, res) => {

  const state = {
    cart: true
  };

  const head = {
    title: 'Cart - StepUp'
  };

  res.render('cart', { state, head });

  console.log('cart');
});


// CHECKOUT PAGE
app.get('/checkout', (req, res) => {

  const state = {
    cart: true
  };

  const head = {
    title: 'Checkout - StepUp'
  };

  res.render('checkout', { state, head });

  console.log('checkout');
});

// LOGIN PAGE
app.get('/login', (req, res) => {

  const state = {
    login: true
  };

  const head = {
    title: 'Login - StepUp'
  };

  res.render('login', { state, head });

  console.log('login');
});

// REGISTER PAGE
app.get('/register', (req, res) => {

  const state = {
    register: true
  };

  const head = {
    title: 'Register - StepUp'
  };

  res.render('register', { state, head });

  console.log('register');
});


// API - sends the product list as JSON
app.get('/api/products', (req, res) => {

  res.json(products);

});


// START THE SERVER
app.listen(PORT, (error) => {

  if (error) {

    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use.`);
    } else {
      console.error('Server failed to start:', error.message);
    }

    process.exit(1);
  }

  console.log(`Server is running on http://localhost:${PORT}`);

});
