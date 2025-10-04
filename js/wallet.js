// Wallet Integration for Irys Testnet
class WalletIntegration {
    constructor() {
        // Check if we already have a wallet instance
        if (window.walletIntegration) {
            return window.walletIntegration;
        }

        this.provider = null;
        this.signer = null;
        this.walletAddress = null;
        this.network = null;
        this.isConnected = false;
        this.onStatusChange = null; // Callback for status changes
        
        // Irys Testnet Configuration
        this.irysConfig = {
            chainId: '0x4F6', // 1270 in hex
            chainName: 'Irys Testnet v1',
            nativeCurrency: {
                name: 'IRYS',
                symbol: 'IRYS',
                decimals: 18
            },
            rpcUrls: ['https://testnet-rpc.irys.xyz/v1/execution-rpc'],
            blockExplorerUrls: ['https://testnet.irys.xyz']
        };

        // Initialize wallet integration
        this.init();
        
        // Make this instance globally available
        window.walletIntegration = this;
    }

    async init() {
        try {
            // Check if wallet is already connected
            if (window.ethereum) {
                const accounts = await window.ethereum.request({ method: 'eth_accounts' });
                if (accounts.length > 0) {
                    await this.connectWallet();
                }
            }
        } catch (error) {
            console.error('Wallet initialization error:', error);
        }
    }

    async connectWallet() {
        try {
            if (!window.ethereum) {
                alert('Please install MetaMask or another Web3 wallet to continue.');
                return false;
            }

            // Request account access
            const accounts = await window.ethereum.request({ 
                method: 'eth_requestAccounts' 
            });

            if (accounts.length > 0) {
                this.walletAddress = accounts[0];
                this.provider = new ethers.providers.Web3Provider(window.ethereum);
                this.signer = this.provider.getSigner();
                this.isConnected = true;

                // Check network
                await this.checkNetwork();

                // Set up event listeners
                this.setupEventListeners();

                // Trigger status change callback
                if (this.onStatusChange) {
                    this.onStatusChange();
                }

                console.log('Wallet connected:', this.walletAddress);
                return true;
            }
        } catch (error) {
            console.error('Wallet connection error:', error);
            alert('Failed to connect wallet. Please try again.');
            return false;
        }
    }

    async disconnectWallet() {
        this.provider = null;
        this.signer = null;
        this.walletAddress = null;
        this.network = null;
        this.isConnected = false;

        // Trigger status change callback
        if (this.onStatusChange) {
            this.onStatusChange();
        }

        console.log('Wallet disconnected');
    }

    async checkNetwork() {
        try {
            if (!this.provider) return false;

            const network = await this.provider.getNetwork();
            this.network = network;

            if (network.chainId !== 1270) {
                console.log('Not connected to Irys Testnet. Current chain ID:', network.chainId);
                return false;
            }

            console.log('Connected to Irys Testnet');
            return true;
        } catch (error) {
            console.error('Network check error:', error);
            return false;
        }
    }

    async addNetworkToWallet() {
        try {
            if (!window.ethereum) {
                alert('Please install MetaMask or another Web3 wallet to continue.');
                return;
            }

            await window.ethereum.request({
                method: 'wallet_addEthereumChain',
                params: [this.irysConfig]
            });

            console.log('Irys Testnet added to wallet');
        } catch (error) {
            console.error('Add network error:', error);
            if (error.code === 4902) {
                // Network already exists, try to switch
                await this.switchToIrysNetwork();
            }
        }
    }

    async switchToIrysNetwork() {
        try {
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: this.irysConfig.chainId }]
            });
            console.log('Switched to Irys Testnet');
        } catch (error) {
            console.error('Switch network error:', error);
        }
    }

    setupEventListeners() {
        if (window.ethereum) {
            // Listen for account changes
            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length === 0) {
                    this.disconnectWallet();
                } else {
                    this.walletAddress = accounts[0];
                    if (this.onStatusChange) {
                        this.onStatusChange();
                    }
                }
            });

            // Listen for network changes
            window.ethereum.on('chainChanged', (chainId) => {
                console.log('Network changed:', chainId);
                this.checkNetwork();
                if (this.onStatusChange) {
                    this.onStatusChange();
                }
            });
        }
    }

    getShortWalletAddress() {
        if (!this.walletAddress) return 'Not Connected';
        return `${this.walletAddress.slice(0, 6)}...${this.walletAddress.slice(-4)}`;
    }

    getFullWalletAddress() {
        return this.walletAddress;
    }

    async getBalance() {
        try {
            if (!this.signer) return '0';
            const balance = await this.signer.getBalance();
            return ethers.utils.formatEther(balance);
        } catch (error) {
            console.error('Get balance error:', error);
            return '0';
        }
    }

    // Game-specific methods
    async submitGameScore(contractAddress, abi, score) {
        try {
            if (!this.signer) {
                throw new Error('Wallet not connected');
            }

            const contract = new ethers.Contract(contractAddress, abi, this.signer);
            const tx = await contract.submitScore(score);
            
            console.log('Transaction submitted:', tx.hash);
            
            // Wait for confirmation
            const receipt = await tx.wait();
            console.log('Transaction confirmed:', receipt);
            
            return receipt;
        } catch (error) {
            console.error('Submit score error:', error);
            throw error;
        }
    }

    async getGameLeaderboard(contractAddress, abi) {
        try {
            if (!this.provider) {
                throw new Error('Provider not available');
            }

            const contract = new ethers.Contract(contractAddress, abi, this.provider);
            const leaderboard = await contract.getLeaderboard();
            
            return leaderboard;
        } catch (error) {
            console.error('Get leaderboard error:', error);
            throw error;
        }
    }

    async getPlayerScore(contractAddress, abi, playerAddress) {
        try {
            if (!this.provider) {
                throw new Error('Provider not available');
            }

            const contract = new ethers.Contract(contractAddress, abi, this.provider);
            const score = await contract.getPlayerScore(playerAddress);
            
            return score.toString();
        } catch (error) {
            console.error('Get player score error:', error);
            return '0';
        }
    }
}

// Initialize wallet integration when the page loads
document.addEventListener('DOMContentLoaded', function() {
    if (typeof ethers !== 'undefined') {
        new WalletIntegration();
    } else {
        console.error('Ethers.js not loaded. Wallet integration unavailable.');
    }
});
