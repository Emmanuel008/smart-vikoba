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
      addResult('❌ window.ethereum is not available - MetaMask not installed');
      return;
    }
    addResult('✅ window.ethereum is available');

    // Test 2: Check if connectWallet function exists
    if (typeof connectWallet !== 'function') {
      addResult('❌ connectWallet function is not available');
      return;
    }
    addResult('✅ connectWallet function is available');

    // Test 3: Try to connect
    try {
      addResult('🔄 Attempting to connect wallet...');
      await connectWallet();
      addResult('✅ Wallet connection successful!');
    } catch (err) {
      addResult(`❌ Wallet connection failed: ${err}`);
    }
  };

  return (
    <Box sx={{ p: 4, maxWidth: 600, margin: '0 auto' }}>
      <Typography variant="h4" gutterBottom>
        Wallet Connection Test
      </Typography>
      
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>Current Status:</Typography>
        <Typography>Connected: {walletConnection.isConnected ? '✅ Yes' : '❌ No'}</Typography>
        <Typography>Address: {walletConnection.address || 'None'}</Typography>
        <Typography>Chain ID: {walletConnection.chainId || 'None'}</Typography>
        <Typography>Loading: {isLoading ? '✅ Yes' : '❌ No'}</Typography>
        {error && <Alert severity="error" sx={{ mt: 1 }}>Error: {error}</Alert>}
      </Box>

      <Box sx={{ mb: 3 }}>
        <Button 
          variant="contained" 
          onClick={testWalletConnection}
          disabled={isLoading}
          sx={{ mr: 2 }}
        >
          {isLoading ? <CircularProgress size={20} /> : 'Test Wallet Connection'}
        </Button>
        
        <Button 
          variant="outlined" 
          onClick={connectWallet}
          disabled={isLoading}
          sx={{ mr: 2 }}
        >
          Connect Wallet
        </Button>
        
        <Button 
          variant="outlined" 
          onClick={disconnectWallet}
          disabled={isLoading}
        >
          Disconnect Wallet
        </Button>
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>Test Results:</Typography>
        <Box sx={{ 
          backgroundColor: '#f5f5f5', 
          p: 2, 
          borderRadius: 1, 
          maxHeight: 300, 
          overflow: 'auto',
          fontFamily: 'monospace',
          fontSize: '0.875rem'
        }}>
          {testResults.length === 0 ? (
            <Typography color="text.secondary">No tests run yet. Click "Test Wallet Connection" to start.</Typography>
          ) : (
            testResults.map((result, index) => (
              <div key={index}>{result}</div>
            ))
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default WalletTest;
