import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BrowserProvider } from 'ethers';
import { User, WalletConnection } from '../types';

interface WalletContextType {
  user: User | null;
  walletConnection: WalletConnection;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchNetwork: (chainId: number) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

// Supported networks
const SUPPORTED_NETWORKS = {
  polygon: {
    chainId: 137,
    name: 'Polygon',
    rpcUrl: 'https://polygon-rpc.com',
    blockExplorer: 'https://polygonscan.com',
    nativeCurrency: {
      name: 'MATIC',
      symbol: 'MATIC',
      decimals: 18
    }
  },
  celo: {
    chainId: 42220,
    name: 'Celo',
    rpcUrl: 'https://forno.celo.org',
    blockExplorer: 'https://celoscan.io',
    nativeCurrency: {
      name: 'Celo',
      symbol: 'CELO',
      decimals: 18
    }
  },
  ethereum: {
    chainId: 1,
    name: 'Ethereum',
    rpcUrl: 'https://mainnet.infura.io/v3/YOUR_INFURA_KEY',
    blockExplorer: 'https://etherscan.io',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18
    }
  }
};

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [walletConnection, setWalletConnection] = useState<WalletConnection>({
    isConnected: false,
    address: '',
    chainId: 0,
    provider: null
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if wallet is already connected
  useEffect(() => {
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          const provider = new BrowserProvider(window.ethereum);
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          const network = await provider.getNetwork();
          
          setWalletConnection({
            isConnected: true,
            address,
            chainId: Number(network.chainId),
            provider
          });

          // Load user data from localStorage or API
          const savedUser = localStorage.getItem('chama_user');
          if (savedUser) {
            setUser(JSON.parse(savedUser));
          } else {
            // Create basic user profile
            const newUser: User = {
              address,
              name: '',
              email: '',
              isConnected: true
            };
            setUser(newUser);
            localStorage.setItem('chama_user', JSON.stringify(newUser));
          }
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const connectWallet = async () => {
    console.log('connectWallet called');
    if (typeof window.ethereum === 'undefined') {
      console.log('MetaMask not detected');
      setError('MetaMask is not installed. Please install MetaMask to continue.');
      return;
    }

    console.log('MetaMask detected, starting connection...');
    setIsLoading(true);
    setError(null);

    try {
      // Request account access
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });

      if (accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();

      // Check if connected to supported network
      const supportedChainIds = Object.values(SUPPORTED_NETWORKS).map(net => net.chainId);
      if (!supportedChainIds.includes(Number(network.chainId))) {
        // Switch to Polygon by default
        await switchNetwork(SUPPORTED_NETWORKS.polygon.chainId);
      }

      setWalletConnection({
        isConnected: true,
        address,
        chainId: Number(network.chainId),
        provider
      });

      // Load or create user profile
      const savedUser = localStorage.getItem('chama_user');
      if (savedUser) {
        const userData = JSON.parse(savedUser);
        setUser({ ...userData, address, isConnected: true });
      } else {
        const newUser: User = {
          address,
          name: '',
          email: '',
          isConnected: true
        };
        setUser(newUser);
        localStorage.setItem('chama_user', JSON.stringify(newUser));
      }

    } catch (error: any) {
      setError(error.message || 'Failed to connect wallet');
      console.error('Wallet connection error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    setUser(null);
    setWalletConnection({
      isConnected: false,
      address: '',
      chainId: 0,
      provider: null
    });
    localStorage.removeItem('chama_user');
  };

  const switchNetwork = async (chainId: number) => {
    if (typeof window.ethereum === 'undefined') {
      throw new Error('MetaMask is not installed');
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
    } catch (error: any) {
      // If the network doesn't exist, add it
      if (error.code === 4902) {
        const network = Object.values(SUPPORTED_NETWORKS).find(net => net.chainId === chainId);
        if (network) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: `0x${chainId.toString(16)}`,
              chainName: network.name,
              rpcUrls: [network.rpcUrl],
              blockExplorerUrls: [network.blockExplorer],
              nativeCurrency: network.nativeCurrency
            }],
          });
        }
      } else {
        throw error;
      }
    }
  };

  // Listen for account changes
  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          checkWalletConnection();
        }
      };

      const handleChainChanged = (chainId: string) => {
        checkWalletConnection();
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  const value: WalletContextType = {
    user,
    walletConnection,
    connectWallet,
    disconnectWallet,
    switchNetwork,
    isLoading,
    error
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any;
  }
}
