const express = require('express');
const router = express.Router();

// Import controllers
const cryptoController = require('../controllers/cryptoController');

// Crypto conversion routes
router.get('/convert', cryptoController.convertCrypto);
router.get('/price/:symbol', cryptoController.getPrice);
router.get('/balance/:address', cryptoController.getBalance);
router.get('/price/multiple', cryptoController.getMultiplePrices);

// Payment routes
router.post('/payment/create', cryptoController.createPayment);
router.post('/payment/webhook', cryptoController.paymentWebhook);

module.exports = router;