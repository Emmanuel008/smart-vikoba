import React, { useState } from 'react';
import { Button, Box, Typography, Alert, CircularProgress } from '@mui/material';
import { useWallet } from '../contexts/WalletContext';

const WalletTest: React.FC = () => {
  const { connectWallet, disconnectWallet, walletConnection, isLoading, error } = useWallet();
  const [testResults, setTestResults] = useState<string[]>([]);

  const addResult = (message: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const testWalletConnection = async () => {
    addResult('Starting wallet connection test...');
    
    // Test 1: Check if window.ethereum exists
    if (typeof window.ethereum === 'undefined') {
      addResult('[ERROR] window.ethereum is not available - MetaMask not installed');
      return;
    }
    addResult('[SUCCESS] window.ethereum is available');

    // Test 2: Check if connectWallet function exists
    if (typeof connectWallet !== 'function') {
      addResult('[ERROR] connectWallet function is not available');
      return;
    }
    addResult('[SUCCESS] connectWallet function is available');

    // Test 3: Try to connect
    try {
      addResult('[INFO] Attempting to connect wallet...');
      await connectWallet();
      addResult('[SUCCESS] Wallet connection successful!');
    } catch (err) {
      addResult(`[ERROR] Wallet connection failed: ${err}`);
    }
  };

  return (
    <Box sx={{ 
      p: 4, 
      maxWidth: 800, 
      margin: '0 auto',
      backgroundColor: '#fafafa',
      borderRadius: 2,
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <Typography 
        variant="h4" 
        gutterBottom
        sx={{ 
          color: '#1976d2',
          fontWeight: 600,
          textAlign: 'center',
          mb: 4
        }}
      >
        Wallet Connection Test
      </Typography>
      
      <Box sx={{ 
        mb: 4,
        p: 3,
        backgroundColor: 'white',
        borderRadius: 2,
        border: '1px solid #e0e0e0'
      }}>
        <Typography 
          variant="h6" 
          gutterBottom
          sx={{ 
            color: '#424242',
            fontWeight: 500,
            mb: 2
          }}
        >
          Current Status
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
          <Typography sx={{ color: '#666' }}>
            <strong>Connected:</strong> {walletConnection.isConnected ? 'Yes' : 'No'}
          </Typography>
          <Typography sx={{ color: '#666' }}>
            <strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}
          </Typography>
          <Typography sx={{ color: '#666', gridColumn: '1 / -1' }}>
            <strong>Address:</strong> {walletConnection.address || 'None'}
          </Typography>
          <Typography sx={{ color: '#666', gridColumn: '1 / -1' }}>
            <strong>Chain ID:</strong> {walletConnection.chainId || 'None'}
          </Typography>
        </Box>
        {error && <Alert severity="error" sx={{ mt: 2 }}>Error: {error}</Alert>}
      </Box>

      <Box sx={{ 
        mb: 4,
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <Button 
          variant="contained" 
          onClick={testWalletConnection}
          disabled={isLoading}
          sx={{ 
            minWidth: 200,
            height: 48,
            fontSize: '1rem',
            fontWeight: 500
          }}
        >
          {isLoading ? <CircularProgress size={20} /> : 'Test Wallet Connection'}
        </Button>
        
        <Button 
          variant="outlined" 
          onClick={connectWallet}
          disabled={isLoading}
          sx={{ 
            minWidth: 150,
            height: 48,
            fontSize: '1rem',
            fontWeight: 500
          }}
        >
          Connect Wallet
        </Button>
        
        <Button 
          variant="outlined" 
          onClick={disconnectWallet}
          disabled={isLoading}
          sx={{ 
            minWidth: 150,
            height: 48,
            fontSize: '1rem',
            fontWeight: 500
          }}
        >
          Disconnect Wallet
        </Button>
      </Box>

      <Box>
        <Typography 
          variant="h6" 
          gutterBottom
          sx={{ 
            color: '#424242',
            fontWeight: 500,
            mb: 2
          }}
        >
          Test Results
        </Typography>
        <Box sx={{ 
          backgroundColor: '#f8f9fa', 
          p: 3, 
          borderRadius: 2, 
          maxHeight: 400, 
          overflow: 'auto',
          fontFamily: 'monospace',
          fontSize: '0.875rem',
          border: '1px solid #e0e0e0',
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#f1f1f1',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#c1c1c1',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            backgroundColor: '#a8a8a8',
          }
        }}>
          {testResults.length === 0 ? (
            <Typography 
              color="text.secondary"
              sx={{ 
                fontStyle: 'italic',
                textAlign: 'center',
                py: 2
              }}
            >
              No tests run yet. Click "Test Wallet Connection" to start.
            </Typography>
          ) : (
            testResults.map((result, index) => (
              <Box 
                key={index}
                sx={{ 
                  py: 0.5,
                  borderBottom: index < testResults.length - 1 ? '1px solid #e0e0e0' : 'none',
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.02)'
                  }
                }}
              >
                {result}
              </Box>
            ))
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default WalletTest;
