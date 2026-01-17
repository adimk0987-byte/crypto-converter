// Helper functions for the crypto converter gateway

// Format currency values
const formatCurrency = (value, decimals = 8) => {
  return parseFloat(value).toFixed(decimals);
};

// Validate if a value is a positive number
const isValidPositiveNumber = (value) => {
  const num = parseFloat(value);
  return !isNaN(num) && num > 0;
};

// Validate cryptocurrency symbol (basic validation)
const isValidCryptoSymbol = (symbol) => {
  return typeof symbol === 'string' && symbol.length >= 2 && symbol.length <= 10 && symbol.match(/^[A-Z]+$/);
};

// Sanitize user input
const sanitizeInput = (input) => {
  if (typeof input === 'string') {
    return input.trim();
  }
  return input;
};

// Generate unique ID
const generateId = () => {
  return `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate URL
const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (error) {
    return false;
  }
};

module.exports = {
  formatCurrency,
  isValidPositiveNumber,
  isValidCryptoSymbol,
  sanitizeInput,
  generateId,
  isValidEmail,
  isValidUrl
};