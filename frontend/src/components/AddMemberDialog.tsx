import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  Alert,
  CircularProgress
} from '@mui/material';
import { PersonAdd as PersonAddIcon } from '@mui/icons-material';

interface AddMemberDialogProps {
  open: boolean;
  onClose: () => void;
  onAddMember: (memberData: MemberFormData) => Promise<void>;
  groupName: string;
  currentMemberCount: number;
  maxMembers: number;
}

export interface MemberFormData {
  walletAddress: string;
  name: string;
  email: string;
}

const AddMemberDialog: React.FC<AddMemberDialogProps> = ({
  open,
  onClose,
  onAddMember,
  groupName,
  currentMemberCount,
  maxMembers
}) => {
  const [formData, setFormData] = useState<MemberFormData>({
    walletAddress: '',
    name: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof MemberFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
    setError(null);
  };

  const validateForm = (): boolean => {
    if (!formData.walletAddress.trim()) {
      setError('Wallet address is required');
      return false;
    }
    
    if (!formData.name.trim()) {
      setError('Member name is required');
      return false;
    }
    
    if (!formData.email.trim()) {
      setError('Email address is required');
      return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    
    // Basic wallet address validation (Ethereum address format)
    const walletRegex = /^0x[a-fA-F0-9]{40}$/;
    if (!walletRegex.test(formData.walletAddress)) {
      setError('Please enter a valid Ethereum wallet address');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await onAddMember(formData);
      handleClose();
    } catch (err: any) {
      setError(err.message || 'Failed to add member');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      walletAddress: '',
      name: '',
      email: ''
    });
    setError(null);
    onClose();
  };

  const isGroupFull = currentMemberCount >= maxMembers;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <PersonAddIcon color="primary" />
          <Typography variant="h6">Add Member to {groupName}</Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        {isGroupFull && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            This group has reached its maximum capacity of {maxMembers} members.
          </Alert>
        )}
        
        <Box sx={{ pt: 1 }}>
          <TextField
            fullWidth
            label="Wallet Address"
            value={formData.walletAddress}
            onChange={handleInputChange('walletAddress')}
            margin="normal"
            placeholder="0x..."
            disabled={isGroupFull || loading}
            helperText="Enter the member's Ethereum wallet address"
          />
          
          <TextField
            fullWidth
            label="Member Name"
            value={formData.name}
            onChange={handleInputChange('name')}
            margin="normal"
            placeholder="John Doe"
            disabled={isGroupFull || loading}
            helperText="Enter the member's full name"
          />
          
          <TextField
            fullWidth
            label="Email Address"
            value={formData.email}
            onChange={handleInputChange('email')}
            margin="normal"
            placeholder="john@example.com"
            type="email"
            disabled={isGroupFull || loading}
            helperText="Enter the member's email address for notifications"
          />
          
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
          
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Current members: {currentMemberCount} / {maxMembers}
          </Typography>
        </Box>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isGroupFull || loading}
          startIcon={loading ? <CircularProgress size={20} /> : <PersonAddIcon />}
        >
          {loading ? 'Adding...' : 'Add Member'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddMemberDialog;
