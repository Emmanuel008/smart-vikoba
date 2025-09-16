import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { GroupFormData } from '../types';

interface CreateGroupDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (groupData: GroupFormData) => void;
}

const CreateGroupDialog: React.FC<CreateGroupDialogProps> = ({
  open,
  onClose,
  onSubmit
}) => {
  const [formData, setFormData] = useState<GroupFormData>({
    name: '',
    description: '',
    contributionAmount: '',
    contributionInterval: 7,
    maxMembers: 10
  });
  const [errors, setErrors] = useState<Partial<Record<keyof GroupFormData, string>>>({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: keyof GroupFormData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any
  ) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: field === 'contributionInterval' || field === 'maxMembers' 
        ? parseInt(value) || 0 
        : value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof GroupFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Group name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Group description is required';
    }

    if (!formData.contributionAmount || parseFloat(formData.contributionAmount) <= 0) {
      newErrors.contributionAmount = 'Contribution amount must be greater than 0';
    }

    if (formData.contributionInterval < 1) {
      newErrors.contributionInterval = 'Contribution interval must be at least 1 day';
    }

    if (formData.maxMembers < 2) {
      newErrors.maxMembers = 'Group must have at least 2 members';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
      handleClose();
    } catch (error) {
      console.error('Error creating group:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      contributionAmount: '',
      contributionInterval: 7,
      maxMembers: 10
    });
    setErrors({});
    setLoading(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="div">
          Create New Savings Group
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Set up a new chama group with your preferred settings
        </Typography>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ pt: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              fullWidth
              label="Group Name"
              value={formData.name}
              onChange={handleInputChange('name')}
              error={!!errors.name}
              helperText={errors.name || 'Choose a memorable name for your group'}
              required
            />

            <TextField
              fullWidth
              label="Group Description"
              value={formData.description}
              onChange={handleInputChange('description')}
              error={!!errors.description}
              helperText={errors.description || 'Describe the purpose and goals of your group'}
              multiline
              rows={3}
              required
            />

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField
                fullWidth
                label="Contribution Amount (ETH)"
                type="number"
                value={formData.contributionAmount}
                onChange={handleInputChange('contributionAmount')}
                error={!!errors.contributionAmount}
                helperText={errors.contributionAmount || 'Amount each member contributes per cycle'}
                inputProps={{ min: 0, step: 0.001 }}
                required
                sx={{ flex: 1, minWidth: 200 }}
              />

              <FormControl fullWidth error={!!errors.contributionInterval} sx={{ flex: 1, minWidth: 200 }}>
                <InputLabel>Contribution Interval</InputLabel>
                <Select
                  value={formData.contributionInterval}
                  onChange={handleInputChange('contributionInterval')}
                  label="Contribution Interval"
                >
                  <MenuItem value={1}>Daily</MenuItem>
                  <MenuItem value={7}>Weekly</MenuItem>
                  <MenuItem value={14}>Bi-weekly</MenuItem>
                  <MenuItem value={30}>Monthly</MenuItem>
                  <MenuItem value={90}>Quarterly</MenuItem>
                </Select>
                {errors.contributionInterval && (
                  <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                    {errors.contributionInterval}
                  </Typography>
                )}
              </FormControl>
            </Box>

            <TextField
              fullWidth
              label="Maximum Members"
              type="number"
              value={formData.maxMembers}
              onChange={handleInputChange('maxMembers')}
              error={!!errors.maxMembers}
              helperText={errors.maxMembers || 'Maximum number of members allowed in the group'}
              inputProps={{ min: 2, max: 50 }}
              required
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained" 
          disabled={loading}
          sx={{ minWidth: 120 }}
        >
          {loading ? 'Creating...' : 'Create Group'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateGroupDialog;