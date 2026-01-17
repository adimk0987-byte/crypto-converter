const axios = require('axios');
const blockchainService = require('../services/blockchainService');
const Payment = require('../models/Payment');
const { generateId } = require('../utils/helpers');

// Get cryptocurrency price from CoinGecko
const getPrice = async (req, res) => {
  try {
    const { symbol } = req.params;
    const response = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${symbol}&vs_currencies=usd`);
    
    if (response.data[symbol]) {
      res.json({ 
        symbol: symbol, 
        price: response.data[symbol].usd,
        timestamp: new Date()
      });
    } else {
      res.status(404).json({ error: `Price for ${symbol} not found` });
    }
  } catch (error) {
    console.error('Error fetching price:', error.message);
    res.status(500).json({ error: 'Failed to fetch price' });
  }
};

// Get multiple cryptocurrency prices
const getMultiplePrices = async (req, res) => {
  try {
    const { ids } = req.query;
    
    if (!ids) {
      return res.status(400).json({ error: 'IDs parameter is required' });
    }
    
    const response = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`);
    
    res.json({
      prices: response.data,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Error fetching multiple prices:', error.message);
    res.status(500).json({ error: 'Failed to fetch prices' });
  }
};

// Get wallet balance
const getBalance = async (req, res) => {
  try {
    const { address } = req.params;
    
    // Validate address using blockchain service
    if (!blockchainService.isValidAddress(address)) {
      return res.status(400).json({ error: 'Invalid address' });
    }
    
    const balance = await blockchainService.getBalance(address);
    
    res.json({ 
      address,
      balance: balance.ether,
      unit: 'ETH' 
    });
  } catch (error) {
    console.error('Error fetching balance:', error.message);
    res.status(500).json({ error: 'Failed to fetch balance' });
  }
};

// Convert cryptocurrency
const convertCrypto = async (req, res) => {
  try {
    const { from, to, amount } = req.query;
    
    if (!from || !to || !amount) {
      return res.status(400).json({ error: 'Missing required parameters: from, to, amount' });
    }
    
    // Get prices for both currencies
    const fromPrice = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${from}&vs_currencies=usd`);
    const toPrice = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${to}&vs_currencies=usd`);
    
    if (!fromPrice.data[from] || !toPrice.data[to]) {
      return res.status(404).json({ error: 'One or both currencies not found' });
    }
    
    const fromPriceUSD = fromPrice.data[from].usd;
    const toPriceUSD = toPrice.data[to].usd;
    
    // Calculate conversion
    const fromValueInUSD = parseFloat(amount) * fromPriceUSD;
    const convertedAmount = fromValueInUSD / toPriceUSD;
    
    res.json({
      from: {
        currency: from,
        amount: parseFloat(amount),
        priceUSD: fromPriceUSD
      },
      to: {
        currency: to,
        amount: parseFloat(convertedAmount.toFixed(8)),
        priceUSD: toPriceUSD
      },
      rate: toPriceUSD / fromPriceUSD,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Error converting crypto:', error.message);
    res.status(500).json({ error: 'Failed to convert cryptocurrency' });
  }
};

// Create payment
const createPayment = async (req, res) => {
  try {
    const { amount, currency, description, userId, orderId } = req.body;
    
    if (!amount || !currency) {
      return res.status(400).json({ error: 'Amount and currency are required' });
    }
    
    // Generate a unique payment ID
    const paymentId = generateId();
    
    // Create payment record in database
    const payment = new Payment({
      id: paymentId,
      amount: parseFloat(amount),
      currency: currency.toUpperCase(),
      description: description || '',
      userId: userId || null,
      orderId: orderId || null,
      status: 'pending',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
    });
    
    await payment.save();
    
    // In a real implementation, this would integrate with a payment processor
    // to generate a payment address or invoice
    
    res.status(201).json({
      id: payment.id,
      amount: payment.amount,
      currency: payment.currency,
      description: payment.description,
      status: payment.status,
      createdAt: payment.createdAt,
      expiresAt: payment.expiresAt
    });
  } catch (error) {
    console.error('Error creating payment:', error.message);
    res.status(500).json({ error: 'Failed to create payment' });
  }
};

// Payment webhook handler
const paymentWebhook = async (req, res) => {
  try {
    // In a real implementation, this would validate the webhook signature
    // and update the payment status in the database
    
    console.log('Payment webhook received:', req.body);
    
    // Extract payment ID from the webhook payload
    const { paymentId, status, txHash } = req.body;
    
    if (paymentId) {
      // Update the payment status in the database
      await Payment.findOneAndUpdate(
        { id: paymentId },
        { 
          status: status || 'completed',
          blockchainTxHash: txHash || null,
          updatedAt: new Date()
        }
      );
    }
    
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Error processing webhook:', error.message);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
};

module.exports = {
  getPrice,
  getMultiplePrices,
  getBalance,
  convertCrypto,
  createPayment,
  paymentWebhook
};