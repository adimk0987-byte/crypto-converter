// Blockchain integration for the Crypto Converter Gateway
// This file serves as the main entry point for blockchain operations

const Web3 = require('web3');
const axios = require('axios');

class BlockchainIntegration {
  constructor(providerUrl) {
    this.web3 = providerUrl ? new Web3(providerUrl) : null;
    this.providerUrl = providerUrl;
  }

  // Initialize Web3 provider
  async initializeProvider(providerUrl) {
    if (providerUrl) {
      this.web3 = new Web3(providerUrl);
      this.providerUrl = providerUrl;
      
      try {
        const networkId = await this.web3.eth.net.getId();
        console.log(`Connected to network with ID: ${networkId}`);
        return true;
      } catch (error) {
        console.error('Error connecting to provider:', error.message);
        return false;
      }
    }
    return false;
  }

  // Get account balance
  async getBalance(address) {
    if (!this.web3) {
      throw new Error('Web3 provider not initialized. Call initializeProvider first.');
    }

    if (!this.web3.utils.isAddress(address)) {
      throw new Error('Invalid address format');
    }

    try {
      const balanceWei = await this.web3.eth.getBalance(address);
      const balanceEth = this.web3.utils.fromWei(balanceWei, 'ether');
      
      return {
        address,
        balanceWei,
        balanceEth: parseFloat(balanceEth)
      };
    } catch (error) {
      throw new Error(`Failed to get balance: ${error.message}`);
    }
  }

  // Get transaction details
  async getTransaction(txHash) {
    if (!this.web3) {
      throw new Error('Web3 provider not initialized. Call initializeProvider first.');
    }

    try {
      const transaction = await this.web3.eth.getTransaction(txHash);
      return transaction;
    } catch (error) {
      throw new Error(`Failed to get transaction: ${error.message}`);
    }
  }

  // Get current block number
  async getCurrentBlock() {
    if (!this.web3) {
      throw new Error('Web3 provider not initialized. Call initializeProvider first.');
    }

    try {
      const blockNumber = await this.web3.eth.getBlockNumber();
      return blockNumber;
    } catch (error) {
      throw new Error(`Failed to get current block: ${error.message}`);
    }
  }

  // Send transaction
  async sendTransaction(transactionObject) {
    if (!this.web3) {
      throw new Error('Web3 provider not initialized. Call initializeProvider first.');
    }

    try {
      const receipt = await this.web3.eth.sendTransaction(transactionObject);
      return receipt;
    } catch (error) {
      throw new Error(`Failed to send transaction: ${error.message}`);
    }
  }

  // Get gas price
  async getGasPrice() {
    if (!this.web3) {
      throw new Error('Web3 provider not initialized. Call initializeProvider first.');
    }

    try {
      const gasPrice = await this.web3.eth.getGasPrice();
      return gasPrice;
    } catch (error) {
      throw new Error(`Failed to get gas price: ${error.message}`);
    }
  }

  // Get cryptocurrency price from CoinGecko
  async getCryptoPrice(cryptoId) {
    try {
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${cryptoId}&vs_currencies=usd`
      );
      
      if (response.data[cryptoId]) {
        return {
          id: cryptoId,
          price: response.data[cryptoId].usd,
          timestamp: new Date()
        };
      } else {
        throw new Error(`Price for ${cryptoId} not found`);
      }
    } catch (error) {
      throw new Error(`Failed to get price: ${error.message}`);
    }
  }

  // Get multiple cryptocurrency prices
  async getMultipleCryptoPrices(cryptoIds) {
    try {
      const ids = Array.isArray(cryptoIds) ? cryptoIds.join(',') : cryptoIds;
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`
      );
      
      return {
        prices: response.data,
        timestamp: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get prices: ${error.message}`);
    }
  }

  // Convert cryptocurrency amount to USD
  async convertCryptoToUSD(cryptoAmount, cryptoId) {
    const priceData = await this.getCryptoPrice(cryptoId);
    const usdValue = parseFloat(cryptoAmount) * priceData.price;
    
    return {
      cryptoAmount: parseFloat(cryptoAmount),
      cryptoId,
      usdValue: usdValue,
      pricePerUnit: priceData.price,
      timestamp: new Date()
    };
  }

  // Convert USD to cryptocurrency amount
  async convertUSDToCrypto(usdAmount, cryptoId) {
    const priceData = await this.getCryptoPrice(cryptoId);
    const cryptoAmount = parseFloat(usdAmount) / priceData.price;
    
    return {
      usdAmount: parseFloat(usdAmount),
      cryptoId,
      cryptoAmount: cryptoAmount,
      pricePerUnit: priceData.price,
      timestamp: new Date()
    };
  }
}

module.exports = BlockchainIntegration;