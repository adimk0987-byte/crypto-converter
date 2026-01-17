# Crypto Converter Gateway

A full-stack cryptocurrency converter and payment gateway application built with Node.js, Express, React, and Web3 integration.

## Features

- 🔐 **Wallet Connection**: Connect with MetaMask and other Ethereum wallets
- 💱 **Crypto Conversion**: Real-time cryptocurrency conversion with live pricing
- 💳 **Payment Processing**: Create and manage crypto payments
- ⛓️ **Blockchain Integration**: Direct blockchain interaction and transaction monitoring
- 🌐 **Responsive UI**: Modern React frontend with intuitive user experience

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (with Mongoose ODM)
- **Web3.js** - Ethereum blockchain integration
- **CoinGecko API** - Cryptocurrency price data

### Frontend
- **React** - Frontend library
- **Web3.js** - Blockchain integration
- **MetaMask Detection** - Wallet connection
- **Axios** - HTTP client

### Blockchain
- **Ethereum** - Primary blockchain network
- **Smart Contract Support** - Extensible for future contract integration

## Project Structure

```
crypto-converter-gateway/
├── backend/           # Node.js Express server
│   ├── controllers/   # Route handlers
│   ├── models/        # Database models
│   ├── routes/        # API routes
│   ├── services/      # Business logic
│   └── utils/         # Helper functions
├── blockchain/        # Blockchain integration
│   ├── contracts/     # Smart contracts (optional)
│   ├── index.js       # Main blockchain service
│   └── utils.js       # Blockchain utilities
└── frontend/          # React application
    ├── public/        # Static assets
    ├── src/           # Source code
    │   ├── components/ # React components
    │   ├── pages/     # Page components
    │   └── services/  # Frontend services
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)
- MetaMask browser extension (for wallet functionality)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd crypto-converter-gateway
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

### Environment Setup

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
INFURA_URL=your_infura_project_url
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm start
```

2. Start the frontend development server:
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Crypto Conversion
- `GET /api/convert?from=:symbol&to=:symbol&amount=:amount` - Convert between cryptocurrencies
- `GET /api/price/:symbol` - Get current price of a cryptocurrency
- `GET /api/balance/:address` - Get wallet balance

### Payments
- `POST /api/payment/create` - Create a new payment
- `POST /api/payment/webhook` - Handle payment webhooks

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please open an issue on GitHub.