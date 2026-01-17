import Web3 from 'web3';
import detectEthereumProvider from '@metamask/detect-provider';

class BlockchainService {
  constructor() {
    this.web3 = null;
    this.provider = null;
    this.account = null;
  }

  // Connect to MetaMask or other Ethereum provider
  async connectWallet() {
    try {
      // Detect if MetaMask is installed
      this.provider = await detectEthereumProvider();
      
      if (!this.provider) {
        throw new Error('Please install a crypto wallet like MetaMask');
      }

      // Initialize Web3 with the provider
      this.web3 = new Web3(this.provider);

      // Request account access
      const accounts = await this.provider.request({
        method: 'eth_requestAccounts',
      });

      this.account = accounts[0];
      
      // Listen for account changes
      this.provider.on('accountsChanged', (newAccounts) => {
        this.account = newAccounts[0];
      });

      return {
        success: true,
        account: this.account,
        network: await this.getNetworkName()
      };
    } catch (error) {
      console.error('Error connecting wallet:', error);
      throw error;
    }
  }

  // Get current network name
  async getNetworkName() {
    if (!this.web3) {
      throw new Error('Web3 not initialized. Connect wallet first.');
    }

    const networkId = await this.web3.eth.net.getId();
    const networks = {
      1: 'Ethereum Mainnet',
      3: 'Ropsten Testnet',
      4: 'Rinkeby Testnet',
      5: 'Goerli Testnet',
      42: 'Kovan Testnet',
      137: 'Polygon Mainnet',
      80001: 'Mumbai Testnet'
    };

    return networks[networkId] || `Network ${networkId}`;
  }

  // Get account balance
  async getBalance(address = null) {
    if (!this.web3) {
      throw new Error('Web3 not initialized. Connect wallet first.');
    }

    const addr = address || this.account;
    if (!addr) {
      throw new Error('No account available');
    }

    const balanceWei = await this.web3.eth.getBalance(addr);
    const balanceEth = this.web3.utils.fromWei(balanceWei, 'ether');

    return {
      wei: balanceWei,
      ether: parseFloat(balanceEth),
      address: addr
    };
  }

  // Send transaction
  async sendTransaction(to, value, gasLimit = 21000) {
    if (!this.web3) {
      throw new Error('Web3 not initialized. Connect wallet first.');
    }

    if (!this.account) {
      throw new Error('No account available. Connect wallet first.');
    }

    try {
      const tx = {
        from: this.account,
        to: to,
        value: this.web3.utils.toWei(value.toString(), 'ether'),
        gas: gasLimit
      };

      const receipt = await this.web3.eth.sendTransaction(tx);
      return receipt;
    } catch (error) {
      console.error('Error sending transaction:', error);
      throw error;
    }
  }

  // Check if connected to wallet
  isConnected() {
    return !!this.account;
  }

  // Get current account
  getCurrentAccount() {
    return this.account;
  }

  // Disconnect wallet
  disconnect() {
    this.account = null;
    this.web3 = null;
    this.provider = null;
  }
}

export default new BlockchainService();