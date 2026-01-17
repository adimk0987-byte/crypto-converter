const { Web3 } = require('web3');
const axios = require('axios');
const utils = require('../../blockchain/utils'); // Import the blockchain utils

class BlockchainService {
  constructor() {
    // Initialize Web3 with provider from environment or default
    const providerUrl = process.env.INFURA_URL || 'https://mainnet.infura.io/v3/';
    this.web3 = new Web3(providerUrl);
  }

  // Get balance for an address
  async getBalance(address) {
    try {
      if (!utils.isValidEthereumAddress(address)) {
        throw new Error('Invalid address format');
      }
      
      const balance = await this.web3.eth.getBalance(address);
      return {
        wei: balance,
        ether: this.web3.utils.fromWei(balance, 'ether')
      };
    } catch (error) {
      throw new Error(`Failed to get balance: ${error.message}`);
    }
  }

  // Convert cryptocurrency to USD
  async convertToUSD(cryptoAmount, cryptoSymbol) {
    try {
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${cryptoSymbol}&vs_currencies=usd`
      );
      
      if (!response.data[cryptoSymbol]) {
        throw new Error(`Price for ${cryptoSymbol} not found`);
      }
      
      const priceUSD = response.data[cryptoSymbol].usd;
      const usdValue = parseFloat(cryptoAmount) * priceUSD;
      
      return {
        cryptoAmount: parseFloat(cryptoAmount),
        cryptoSymbol: cryptoSymbol,
        usdValue: usdValue,
        pricePerUnit: priceUSD
      };
    } catch (error) {
      throw new Error(`Failed to convert to USD: ${error.message}`);
    }
  }

  // Convert USD to cryptocurrency
  async convertFromUSD(usdAmount, cryptoSymbol) {
    try {
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${cryptoSymbol}&vs_currencies=usd`
      );
      
      if (!response.data[cryptoSymbol]) {
        throw new Error(`Price for ${cryptoSymbol} not found`);
      }
      
      const priceUSD = response.data[cryptoSymbol].usd;
      const cryptoAmount = parseFloat(usdAmount) / priceUSD;
      
      return {
        usdAmount: parseFloat(usdAmount),
        cryptoAmount: cryptoAmount,
        cryptoSymbol: cryptoSymbol,
        pricePerUnit: priceUSD
      };
    } catch (error) {
      throw new Error(`Failed to convert from USD: ${error.message}`);
    }
  }

  // Validate an address
  isValidAddress(address) {
    return utils.isValidEthereumAddress(address);
  }

  // Get transaction details
  async getTransaction(txHash) {
    try {
      if (!utils.isValidTransactionHash(txHash)) {
        throw new Error('Invalid transaction hash format');
      }
      
      const transaction = await this.web3.eth.getTransaction(txHash);
      return transaction;
    } catch (error) {
      throw new Error(`Failed to get transaction: ${error.message}`);
    }
  }

  // Get current block number
  async getCurrentBlock() {
    try {
      const blockNumber = await this.web3.eth.getBlockNumber();
      return blockNumber;
    } catch (error) {
      throw new Error(`Failed to get current block: ${error.message}`);
    }
  }
  
  // Format crypto amount
  formatCryptoAmount(amount, decimals = 6) {
    return utils.formatCryptoAmount(amount, decimals);
  }
  
  // Format USD amount
  formatUSDAmount(amount) {
    return utils.formatUSDAmount(amount);
  }
}

module.exports = new BlockchainService();