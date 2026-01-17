import React, { useState } from 'react';
import apiService from '../services/apiService';

const PaymentForm = () => {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('ETH');
  const [description, setDescription] = useState('');
  const [userId, setUserId] = useState('');
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const currencies = [
    { id: 'BTC', name: 'Bitcoin' },
    { id: 'ETH', name: 'Ethereum' },
    { id: 'USDT', name: 'Tether' },
    { id: 'USDC', name: 'USD Coin' },
    { id: 'BNB', name: 'Binance Coin' },
    { id: 'SOL', name: 'Solana' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const paymentData = {
        amount: parseFloat(amount),
        currency,
        description,
        userId: userId || null,
        orderId: orderId || null,
      };

      const paymentResult = await apiService.createPayment(paymentData);
      setResult(paymentResult);
    } catch (err) {
      setError(err.message || 'Failed to create payment');
      console.error('Payment creation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-form">
      <h2>Crypto Payment</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="amount">Amount:</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            step="any"
            min="0"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="currency">Currency:</label>
          <select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            required
          >
            {currencies.map((curr) => (
              <option key={curr.id} value={curr.id}>
                {curr.name} ({curr.id})
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Payment description"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="userId">User ID (optional):</label>
          <input
            type="text"
            id="userId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="User ID"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="orderId">Order ID (optional):</label>
          <input
            type="text"
            id="orderId"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Order ID"
          />
        </div>
        
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Processing...' : 'Create Payment'}
        </button>
      </form>
      
      {error && <div className="error">{error}</div>}
      
      {result && (
        <div className="result">
          <h3>Payment Created</h3>
          <div className="result-details">
            <p><strong>ID:</strong> {result.id}</p>
            <p><strong>Amount:</strong> {result.amount} {result.currency}</p>
            <p><strong>Description:</strong> {result.description}</p>
            <p><strong>Status:</strong> {result.status}</p>
            <p><strong>Created:</strong> {new Date(result.createdAt).toLocaleString()}</p>
            <p><strong>Expires:</strong> {new Date(result.expiresAt).toLocaleString()}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentForm;