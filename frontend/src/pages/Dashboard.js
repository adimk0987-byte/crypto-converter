import React, { useState } from 'react';
import WalletConnect from '../components/WalletConnect';
import CryptoConverter from '../components/CryptoConverter';
import PaymentForm from '../components/PaymentForm';

const Dashboard = () => {
  const [account, setAccount] = useState(null);
  const [network, setNetwork] = useState('');
  const [balance, setBalance] = useState(null);

  const handleConnect = (account, network, balance) => {
    setAccount(account);
    setNetwork(network);
    setBalance(balance);
  };

  const handleDisconnect = () => {
    setAccount(null);
    setNetwork('');
    setBalance(null);
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Crypto Converter Gateway</h1>
        <div className="wallet-section">
          <WalletConnect onConnect={handleConnect} onDisconnect={handleDisconnect} />
        </div>
      </header>

      <main>
        <section className="main-content">
          <div className="info-panel">
            <h2>Connected Account Info</h2>
            {account ? (
              <div>
                <p><strong>Account:</strong> {account.substring(0, 6)}...{account.substring(account.length - 4)}</p>
                <p><strong>Network:</strong> {network}</p>
                <p><strong>Balance:</strong> {balance !== null ? `${balance} ETH` : 'Loading...'}</p>
              </div>
            ) : (
              <p>Connect your wallet to see account information</p>
            )}
          </div>

          <div className="converter-section">
            <CryptoConverter />
          </div>

          <div className="payment-section">
            <PaymentForm />
          </div>
        </section>
      </main>

      <footer>
        <p>Crypto Converter Gateway &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default Dashboard;