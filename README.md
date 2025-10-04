# PlayHirys - Web3 Gaming Platform

A comprehensive web3 gaming platform featuring multiple blockchain-integrated games, wallet connectivity, and on-chain leaderboards.

## 🎮 Games Included

### Main Games
- **100 NAS vs 1 Sprite** (3 difficulty levels: EZ, HD, SHD)
- **Bubble Sprite** - Bubble shooter with smart contract leaderboard
- **Picnic with Sprite** - Number puzzle game
- **Sprite Glide** - Endless runner game
- **Sprite Stack** - Tetris-style game
- **Find the Difference** - Spot the difference game

### Game Features
- 🎯 On-chain score submission
- 🏆 Real-time leaderboards
- 💰 Irys token integration
- 🔗 Wallet connectivity (MetaMask, OKX, etc.)
- 📱 Mobile-responsive design

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/playhirys.git
   cd playhirys
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or serve using a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

3. **Connect your wallet**
   - Install a Web3 wallet (MetaMask, OKX, etc.)
   - Click "Connect Wallet" on any game
   - Get Irys tokens from the faucet: https://irys.xyz/faucet

## 🛠️ Development Setup

### Prerequisites
- Node.js (v16 or higher)
- Git
- Web3 wallet browser extension

### Environment Variables
For smart contract development, create a `.env` file:
```env
PRIVATE_KEY=your_private_key_here
SEPOLIA_URL=https://sepolia.infura.io/v3/your_project_id
MAINNET_URL=https://mainnet.infura.io/v3/your_project_id
```

## 📁 Project Structure

```
playhirys/
├── index.html              # Main homepage
├── games.html              # Games listing page
├── profile.html            # User profile page
├── contributors.html       # Team page
├── contact.html            # Contact page
├── css/                    # Stylesheets
│   ├── reset.css
│   └── style.css
├── js/                     # Main JavaScript files
│   ├── script.js
│   └── wallet.js
├── images/                 # Game assets and images
└── games/                  # Individual game folders
    ├── 100-nas-vs-1-sprite-ez/
    ├── 100-nas-vs-1-sprite-hd/
    ├── 100-nas-vs-1-sprite-shd/
    ├── bubblesprite/
    ├── picnic-with-sprite/
    ├── spriteglide/
    ├── spritestack/
    └── find-the-difference/
```

## 🔧 Technology Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern features
- **JavaScript (ES6+)** - Game logic and interactions
- **Web3.js/Ethers.js** - Blockchain integration

### Backend & Database
- **Supabase** - Real-time database for leaderboards
- **Irys Protocol** - Decentralized data storage
- **Smart Contracts** - On-chain game logic (Solidity)

### Blockchain
- **Ethereum** - Main blockchain
- **Irys** - Data availability layer
- **MetaMask/OKX** - Wallet integration

## 🎯 Game Mechanics

### Score Submission
1. Play any game and achieve a score
2. Click "Submit Score" button
3. Confirm the blockchain transaction
4. Score is recorded on-chain and in database

### Leaderboards
- Real-time updates
- Top 10 players displayed
- Best score per player
- Cross-game rankings

### Wallet Integration
- Multiple wallet support
- Automatic connection detection
- Transaction confirmation
- Balance checking

## 🔒 Security Features

### Smart Contract Security
- OpenZeppelin contracts for security
- Access control mechanisms
- Input validation
- Gas optimization

### Frontend Security
- Input sanitization
- XSS prevention
- CSRF protection
- Secure API calls

## 📱 Mobile Support

All games are fully responsive and optimized for:
- iOS Safari
- Android Chrome
- Mobile wallets
- Touch controls

## 🌐 Deployment

### Static Hosting
- **Netlify** (recommended)
- **Vercel**
- **GitHub Pages**
- **IPFS**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎉 Acknowledgments

- **Irys Protocol** for decentralized storage
- **Supabase** for real-time database
- **OpenZeppelin** for secure smart contracts
- **Web3 Community** for wallet integrations

## 📞 Support

- **Website**: [PlayHirys](https://playhirys.netlify.app)
- **Twitter**: [@PlayHirys](https://twitter.com/playhirys)
- **Irys**: [@Irys_xyz](https://twitter.com/irys_xyz)

## 🚨 Security Notice

**Important**: This project contains Supabase API keys that are meant for public use (anon keys). However, if you're deploying your own version:

1. Replace all Supabase URLs and keys with your own
2. Set up proper Row Level Security (RLS) policies
3. Never commit private keys or sensitive credentials
4. Use environment variables for sensitive data

## 🎮 Play Now!

Visit [PlayHirys](https://playhirys.netlify.app) to start playing and competing on the blockchain!

---

**Made with ❤️ by the PlayHirys Team**
