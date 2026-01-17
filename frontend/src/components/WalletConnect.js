import React, { useState, useEffect } from 'react';
import blockchainService from '../services/blockchainService';

const WalletConnect = ({ onConnect, onDisconnect }) => {
  const [account, setAccount] = useState(null);
  const [network, setNetwork] = useState('');
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if already connected on component mount
    const checkConnection = async () => {
      if (blockchainService.isConnected()) {
        const currentAccount = blockchainService.getCurrentAccount();
        setAccount(currentAccount);
        
        try {
          const networkName = await blockchainService.getNetworkName();
          setNetwork(networkName);
          
          const balanceData = await blockchainService.getBalance();
          setBalance(balanceData.ether);
        } catch (err) {
          console.error('Error getting network or balance:', err);
        }
      }
    };

    checkConnection();

    // Listen for account changes
    const handleAccountsChanged = (newAccounts) => {
      if (newAccounts.length === 0) {
        // User disconnected
        setAccount(null);
        setBalance(null);
        setNetwork('');
        if (onDisconnect) onDisconnect();
      } else {
        setAccount(newAccounts[0]);
        updateBalance(newAccounts[0]);
      }
    };

    // Add event listener if provider exists
    if (blockchainService.provider) {
      blockchainService.provider.on('accountsChanged', handleAccountsChanged);
    }

    // Cleanup
    return () => {
      if (blockchainService.provider) {
        blockchainService.provider.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  const connectWallet = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await blockchainService.connectWallet();
      setAccount(result.account);
      setNetwork(result.network);

      // Get balance
      const balanceData = await blockchainService.getBalance();
      setBalance(balanceData.ether);

      if (onConnect) {
        onConnect(result.account, result.network, balanceData.ether);
      }
    } catch (err) {
      setError(err.message || 'Failed to connect wallet');
      console.error('Wallet connection error:', err);
    } finally {
      setLoading(false);
    }
  };

  const disconnectWallet = () => {
    blockchainService.disconnect();
    setAccount(null);
    setNetwork('');
    setBalance(null);
    
    if (onDisconnect) {
      onDisconnect();
    }
  };

  const updateBalance = async (address = null) => {
    try {
      const balanceData = await blockchainService.getBalance(address);
      setBalance(balanceData.ether);
    } catch (err) {
      console.error('Error updating balance:', err);
    }
  };

  return (
    <div className="wallet-connect">
      {account ? (
        <div className="wallet-connected">
          <div className="wallet-info">
            <p><strong>Account:</strong> {account.substring(0, 6)}...{account.substring(account.length - 4)}</p>
            <p><strong>Network:</strong> {network}</p>
            <p><strong>Balance:</strong> {balance !== null ? `${balance} ETH` : 'Loading...'}</p>
          </div>
          <button onClick={disconnectWallet} className="disconnect-btn">
            Disconnect Wallet
          </button>
        </div>
      ) : (
        <div className="wallet-disconnected">
          <button 
            onClick={connectWallet} 
            disabled={loading}
            className="connect-btn"
          >
            {loading ? 'Connecting...' : 'Connect Wallet'}
          </button>
          {error && <p className="error">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default WalletConnect;