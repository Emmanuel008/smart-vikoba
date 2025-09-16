import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Add as AddIcon,
  Group as GroupIcon,
  AccountBalanceWallet as WalletIcon,
  TrendingUp as TrendingUpIcon,
  History as HistoryIcon,
  Settings as SettingsIcon
} from '@mui/icons-material';
import { useWallet } from '../contexts/WalletContext';
import { Group, GroupFormData } from '../types';
import CreateGroupDialog from './CreateGroupDialog';
import GroupDetails from './GroupDetails';

const Dashboard: React.FC = () => {
  const { user, walletConnection, connectWallet, isLoading, error: walletError } = useWallet();
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  useEffect(() => {
    if (walletConnection.isConnected && user) {
      loadUserGroups();
    }
  }, [walletConnection.isConnected, user]);

  const loadUserGroups = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // In a real app, this would load from the blockchain
      // For now, we'll use mock data
      const mockGroups: Group[] = [
        {
          address: '0x1234567890123456789012345678901234567890',
          name: 'Family Savings',
          description: 'Monthly family savings group',
          contributionAmount: '0.1',
          contributionInterval: 30,
          maxMembers: 10,
          memberCount: 5,
          currentCycle: 1,
          balance: '0.5',
          isActive: true,
          creator: '0x1234567890123456789012345678901234567890',
          createdAt: Date.now() / 1000
        },
        {
          address: '0x2345678901234567890123456789012345678901',
          name: 'Emergency Fund',
          description: 'Emergency fund for unexpected expenses',
          contributionAmount: '0.05',
          contributionInterval: 7,
          maxMembers: 20,
          memberCount: 12,
          currentCycle: 3,
          balance: '1.8',
          isActive: true,
          creator: '0x2345678901234567890123456789012345678901',
          createdAt: Date.now() / 1000 - 86400 * 30
        }
      ];
      
      setGroups(mockGroups);
    } catch (err) {
      setError('Failed to load groups');
      console.error('Error loading groups:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGroup = async (groupData: GroupFormData) => {
    try {
      // In a real app, this would create the group on the blockchain
      console.log('Creating group:', groupData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Add to local state
      const newGroup: Group = {
        address: `0x${Math.random().toString(16).substr(2, 40)}`,
        name: groupData.name,
        description: groupData.description,
        contributionAmount: groupData.contributionAmount,
        contributionInterval: groupData.contributionInterval,
        maxMembers: groupData.maxMembers,
        memberCount: 1,
        currentCycle: 1,
        balance: '0',
        isActive: true,
        creator: user?.address || '',
        createdAt: Date.now() / 1000
      };
      
      setGroups(prev => [newGroup, ...prev]);
    } catch (err) {
      console.error('Error creating group:', err);
      throw err;
    }
  };


  if (!walletConnection.isConnected) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <WalletIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h4" gutterBottom>
            Connect Your Wallet
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Connect your wallet to start managing your savings groups
          </Typography>
          {walletError && (
            <Alert severity="error" sx={{ mb: 2, textAlign: 'left' }}>
              {walletError}
            </Alert>
          )}
          <Button
            variant="contained"
            size="large"
            onClick={() => {
              console.log('Connect Wallet button clicked');
              connectWallet();
            }}
            startIcon={isLoading ? <CircularProgress size={20} /> : <WalletIcon />}
            disabled={isLoading}
          >
            {isLoading ? 'Connecting...' : 'Connect Wallet'}
          </Button>
        </Box>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Welcome back, {user?.name || 'User'}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your savings groups and track your contributions
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setCreateGroupOpen(true)}
          size="large"
        >
          Create Group
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Stats Cards */}
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Card sx={{ flex: 1, minWidth: 200 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <GroupIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Total Groups</Typography>
              </Box>
              <Typography variant="h4" color="primary">
                {groups.length}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, minWidth: 200 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUpIcon color="success" sx={{ mr: 1 }} />
                <Typography variant="h6">Active Groups</Typography>
              </Box>
              <Typography variant="h4" color="success.main">
                {groups.filter(g => g.isActive).length}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, minWidth: 200 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <WalletIcon color="info" sx={{ mr: 1 }} />
                <Typography variant="h6">Total Balance</Typography>
              </Box>
              <Typography variant="h4" color="info.main">
                {groups.reduce((sum, group) => sum + parseFloat(group.balance), 0).toFixed(4)} ETH
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, minWidth: 200 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <HistoryIcon color="warning" sx={{ mr: 1 }} />
                <Typography variant="h6">Total Members</Typography>
              </Box>
              <Typography variant="h4" color="warning.main">
                {groups.reduce((sum, group) => sum + group.memberCount, 0)}
              </Typography>
            </CardContent>
          </Card>
        </Box>

        {/* Groups List */}
        <Box>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">Your Groups</Typography>
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={() => setCreateGroupOpen(true)}
                >
                  Create New Group
                </Button>
              </Box>
              
              {groups.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <GroupIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    No groups yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Create your first savings group to get started
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setCreateGroupOpen(true)}
                  >
                    Create Group
                  </Button>
                </Box>
              ) : (
                <List>
                  {groups.map((group) => (
                    <ListItem
                      key={group.address}
                      component="div"
                      onClick={() => setSelectedGroup(group)}
                      sx={{ border: 1, borderColor: 'divider', borderRadius: 1, mb: 1, cursor: 'pointer' }}
                    >
                      <ListItemText
                        primary={group.name}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {group.description}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                              <Chip 
                                label={`${group.contributionAmount} ETH`} 
                                size="small" 
                                color="primary" 
                              />
                              <Chip 
                                label={`${group.memberCount}/${group.maxMembers} members`} 
                                size="small" 
                                color="secondary" 
                              />
                              <Chip 
                                label={group.isActive ? 'Active' : 'Inactive'} 
                                size="small" 
                                color={group.isActive ? 'success' : 'default'} 
                              />
                            </Box>
                          </Box>
                        }
                      />
                      <ListItemSecondaryAction>
                        <IconButton edge="end" onClick={() => setSelectedGroup(group)}>
                          <SettingsIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>

      <CreateGroupDialog
        open={createGroupOpen}
        onClose={() => setCreateGroupOpen(false)}
        onSubmit={handleCreateGroup}
      />

      {selectedGroup && (
        <GroupDetails
          group={selectedGroup}
          open={!!selectedGroup}
          onClose={() => setSelectedGroup(null)}
          onUpdate={loadUserGroups}
        />
      )}
    </Container>
  );
};

export default Dashboard;