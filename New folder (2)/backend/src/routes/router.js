const express = require('express');
const router = express.Router();
const { addProduct, getAllProducts, getProductById, updateProduct, deleteProduct, searchProducts,  } = require('../controller/api');


// Routes for products
router.post('/add', addProduct)
router.get('/get', getAllProducts);
router.get('/get/:id', getProductById);
router.put('/update/:id', updateProduct);
router.delete('/delete/:id', deleteProduct);
router.get('/search', searchProducts);


// Auth routes
// router.post('/register', register);
// router.post('/login', login);
// router.put('/logout', logout);


module.exports = router;