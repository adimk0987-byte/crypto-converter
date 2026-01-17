// Utility functions for blockchain operations

// Validate Ethereum address
function isValidEthereumAddress(address) {
  const addressRegex = /^0x[a-fA-F0-9]{40}$/;
  return addressRegex.test(address);
}

// Validate transaction hash
function isValidTransactionHash(hash) {
  const hashRegex = /^0x[a-fA-F0-9]{64}$/;
  return hashRegex.test(hash);
}

// Convert wei to ether
function weiToEther(wei) {
  if (typeof web3 !== 'undefined') {
    // Using Web3 instance if available
    return web3.utils.fromWei(wei.toString(), 'ether');
  } else {
    // Manual conversion (requires BN.js or similar)
    const weiBN = typeof wei === 'string' ? BigInt(wei) : BigInt(wei);
    const etherBN = weiBN / BigInt(1000000000000000000); // 10^18
    return parseFloat(etherBN.toString());
  }
}

// Convert ether to wei
function etherToWei(ether) {
  if (typeof web3 !== 'undefined') {
    // Using Web3 instance if available
    return web3.utils.toWei(ether.toString(), 'ether');
  } else {
    // Manual conversion (requires BN.js or similar)
    const etherBN = BigInt(Math.floor(parseFloat(ether) * 1000000000000000000));
    return etherBN.toString();
  }
}

// Format large numbers for display
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(2) + 'K';
  } else {
    return num.toString();
  }
}

// Format cryptocurrency amount with appropriate decimals
function formatCryptoAmount(amount, decimals = 6) {
  const num = parseFloat(amount);
  if (isNaN(num)) return '0';
  
  // For small amounts, show more precision
  if (num < 0.0001) {
    return num.toFixed(8);
  } else if (num < 0.01) {
    return num.toFixed(6);
  } else {
    return num.toFixed(decimals);
  }
}

// Format USD amount
function formatUSDAmount(amount) {
  const num = parseFloat(amount);
  if (isNaN(num)) return '$0.00';
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
}

// Get network name from network ID
function getNetworkName(networkId) {
  const networks = {
    1: 'Ethereum Mainnet',
    3: 'Ropsten Testnet',
    4: 'Rinkeby Testnet',
    5: 'Goerli Testnet',
    42: 'Kovan Testnet',
    137: 'Polygon Mainnet',
    80001: 'Mumbai Testnet',
    56: 'Binance Smart Chain',
    97: 'Binance Smart Chain Testnet'
  };

  return networks[networkId] || `Network ${networkId}`;
}

// Check if network is a testnet
function isTestnet(networkId) {
  const testnetIds = [3, 4, 5, 42, 80001, 97]; // Common testnet IDs
  return testnetIds.includes(Number(networkId));
}

// Generate a random Ethereum address (for testing purposes)
function generateRandomAddress() {
  const characters = '0123456789abcdef';
  let address = '0x';
  for (let i = 0; i < 40; i++) {
    address += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return address;
}

module.exports = {
  isValidEthereumAddress,
  isValidTransactionHash,
  weiToEther,
  etherToWei,
  formatNumber,
  formatCryptoAmount,
  formatUSDAmount,
  getNetworkName,
  isTestnet,
  generateRandomAddress
};