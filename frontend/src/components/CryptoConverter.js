import React, { useState } from 'react';
import apiService from '../services/apiService';

const CryptoConverter = () => {
  const [fromCurrency, setFromCurrency] = useState('bitcoin');
  const [toCurrency, setToCurrency] = useState('ethereum');
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Common cryptocurrencies
  const cryptocurrencies = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
    { id: 'binancecoin', name: 'Binance Coin', symbol: 'BNB' },
    { id: 'solana', name: 'Solana', symbol: 'SOL' },
    { id: 'cardano', name: 'Cardano', symbol: 'ADA' },
    { id: 'ripple', name: 'Ripple', symbol: 'XRP' },
    { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE' },
    { id: 'matic-network', name: 'Polygon', symbol: 'MATIC' },
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC' },
    { id: 'chainlink', name: 'Chainlink', symbol: 'LINK' },
  ];

  const handleConvert = async (e) => {
    e.preventDefault();
    
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const conversionResult = await apiService.convertCrypto(fromCurrency, toCurrency, amount);
      setResult(conversionResult);
    } catch (err) {
      setError(err.message || 'Failed to convert cryptocurrency');
      console.error('Conversion error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    if (result) {
      setAmount(result.to.amount.toString());
      setResult({
        from: result.to,
        to: result.from,
        rate: 1 / result.rate,
        timestamp: result.timestamp
      });
    }
  };

  return (
    <div className="crypto-converter">
      <h2>Crypto Converter</h2>
      
      <form onSubmit={handleConvert}>
        <div className="converter-row">
          <div className="input-group">
            <label htmlFor="fromCurrency">From:</label>
            <select
              id="fromCurrency"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {cryptocurrencies.map((crypto) => (
                <option key={crypto.id} value={crypto.id}>
                  {crypto.name} ({crypto.symbol})
                </option>
              ))}
            </select>
          </div>
          
          <div className="input-group">
            <label htmlFor="amount">Amount:</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              step="any"
              min="0"
            />
          </div>
          
          <div className="swap-btn-container">
            <button type="button" onClick={handleSwap} className="swap-btn">
              ⇄
            </button>
          </div>
          
          <div className="input-group">
            <label htmlFor="toCurrency">To:</label>
            <select
              id="toCurrency"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {cryptocurrencies.map((crypto) => (
                <option key={crypto.id} value={crypto.id}>
                  {crypto.name} ({crypto.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <button type="submit" disabled={loading} className="convert-btn">
          {loading ? 'Converting...' : 'Convert'}
        </button>
      </form>
      
      {error && <div className="error">{error}</div>}
      
      {result && (
        <div className="result">
          <h3>Conversion Result</h3>
          <div className="result-details">
            <p>
              <span className="amount">{result.from.amount} {result.from.currency.toUpperCase()}</span>
              <span className="equals"> = </span>
              <span className="amount">{result.to.amount} {result.to.currency.toUpperCase()}</span>
            </p>
            <p>Exchange Rate: 1 {result.from.currency.toUpperCase()} = {result.rate.toFixed(6)} {result.to.currency.toUpperCase()}</p>
            <p>Value in USD: {result.from.amount * result.from.priceUSD} USD → {result.to.amount * result.to.priceUSD} USD</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CryptoConverter;