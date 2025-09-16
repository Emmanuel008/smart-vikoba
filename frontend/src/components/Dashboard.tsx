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
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>
        {/* Header Section */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start', 
          mb: 6,
          flexWrap: 'wrap',
          gap: 2
        }}>
          <Box sx={{ flex: 1, minWidth: 300 }}>
            <Typography 
              variant="h3" 
              gutterBottom
              sx={{ 
                fontWeight: 700,
                color: '#1976d2',
                mb: 1
              }}
            >
              Welcome back, {user?.name || 'User'}!
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary"
              sx={{ 
                fontWeight: 400,
                opacity: 0.8
              }}
            >
              Manage your savings groups and track your contributions
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setCreateGroupOpen(true)}
            size="large"
            sx={{
              height: 56,
              px: 4,
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: 12,
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
              '&:hover': {
                boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.2s ease-in-out'
            }}
          >
            Create Group
          </Button>
        </Box>

        {error && (
          <Alert 
            severity="error" 
            sx={{ 
              mb: 4,
              borderRadius: 2,
              fontSize: '1rem'
            }}
          >
            {error}
          </Alert>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Stats Cards */}
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: 3,
            mb: 2
          }}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                right: 0,
                width: '100px',
                height: '100px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                transform: 'translate(30px, -30px)',
              }
            }}>
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <GroupIcon sx={{ mr: 1.5, fontSize: 28 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Total Groups
                  </Typography>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {groups.length}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  All your savings groups
                </Typography>
              </CardContent>
            </Card>

            <Card sx={{ 
              background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                right: 0,
                width: '100px',
                height: '100px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                transform: 'translate(30px, -30px)',
              }
            }}>
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingUpIcon sx={{ mr: 1.5, fontSize: 28 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Active Groups
                  </Typography>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {groups.filter(g => g.isActive).length}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Currently running
                </Typography>
              </CardContent>
            </Card>

            <Card sx={{ 
              background: 'linear-gradient(135deg, #0288d1 0%, #03a9f4 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                right: 0,
                width: '100px',
                height: '100px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                transform: 'translate(30px, -30px)',
              }
            }}>
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <WalletIcon sx={{ mr: 1.5, fontSize: 28 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Total Balance
                  </Typography>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {groups.reduce((sum, group) => sum + parseFloat(group.balance), 0).toFixed(4)} ETH
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Across all groups
                </Typography>
              </CardContent>
            </Card>

            <Card sx={{ 
              background: 'linear-gradient(135deg, #ed6c02 0%, #ff9800 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                right: 0,
                width: '100px',
                height: '100px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                transform: 'translate(30px, -30px)',
              }
            }}>
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <HistoryIcon sx={{ mr: 1.5, fontSize: 28 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Total Members
                  </Typography>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {groups.reduce((sum, group) => sum + group.memberCount, 0)}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Community size
                </Typography>
              </CardContent>
            </Card>
          </Box>

          {/* Groups List */}
          <Box>
            <Card sx={{ 
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              borderRadius: 3
            }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  mb: 4,
                  flexWrap: 'wrap',
                  gap: 2
                }}>
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      fontWeight: 700,
                      color: '#1976d2'
                    }}
                  >
                    Your Groups
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={() => setCreateGroupOpen(true)}
                    sx={{
                      borderRadius: 2,
                      px: 3,
                      py: 1.5,
                      fontWeight: 600,
                      borderColor: '#1976d2',
                      color: '#1976d2',
                      '&:hover': {
                        borderColor: '#1565c0',
                        backgroundColor: 'rgba(25, 118, 210, 0.04)',
                        transform: 'translateY(-1px)',
                      },
                      transition: 'all 0.2s ease-in-out'
                    }}
                  >
                    Create New Group
                  </Button>
                </Box>
                
                {groups.length === 0 ? (
                  <Box sx={{ 
                    textAlign: 'center', 
                    py: 8,
                    px: 4
                  }}>
                    <Box sx={{
                      width: 120,
                      height: 120,
                      borderRadius: '50%',
                      backgroundColor: '#f5f5f5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 24px',
                      border: '2px dashed #e0e0e0'
                    }}>
                      <GroupIcon sx={{ fontSize: 48, color: '#9e9e9e' }} />
                    </Box>
                    <Typography 
                      variant="h5" 
                      gutterBottom
                      sx={{ 
                        fontWeight: 600,
                        color: '#424242',
                        mb: 2
                      }}
                    >
                      No groups yet
                    </Typography>
                    <Typography 
                      variant="body1" 
                      color="text.secondary" 
                      sx={{ 
                        mb: 4,
                        maxWidth: 400,
                        margin: '0 auto 32px'
                      }}
                    >
                      Create your first savings group to start building your financial future with friends and family
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() => setCreateGroupOpen(true)}
                      size="large"
                      sx={{
                        px: 4,
                        py: 2,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        borderRadius: 12,
                        boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                        '&:hover': {
                          boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
                          transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.2s ease-in-out'
                      }}
                    >
                      Create Your First Group
                    </Button>
                  </Box>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {groups.map((group) => (
                      <Card
                        key={group.address}
                        onClick={() => setSelectedGroup(group)}
                        sx={{ 
                          cursor: 'pointer',
                          border: '1px solid #e0e0e0',
                          borderRadius: 2,
                          transition: 'all 0.2s ease-in-out',
                          '&:hover': {
                            borderColor: '#1976d2',
                            boxShadow: '0 4px 20px rgba(25, 118, 210, 0.15)',
                            transform: 'translateY(-2px)',
                          }
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Box sx={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'flex-start',
                            mb: 2
                          }}>
                            <Box sx={{ flex: 1 }}>
                              <Typography 
                                variant="h6" 
                                sx={{ 
                                  fontWeight: 600,
                                  color: '#1976d2',
                                  mb: 1
                                }}
                              >
                                {group.name}
                              </Typography>
                              <Typography 
                                variant="body2" 
                                color="text.secondary"
                                sx={{ mb: 2 }}
                              >
                                {group.description}
                              </Typography>
                              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                <Chip 
                                  label={`${group.contributionAmount} ETH`} 
                                  size="small" 
                                  color="primary"
                                  sx={{ fontWeight: 500 }}
                                />
                                <Chip 
                                  label={`${group.memberCount}/${group.maxMembers} members`} 
                                  size="small" 
                                  color="secondary"
                                  sx={{ fontWeight: 500 }}
                                />
                                <Chip 
                                  label={group.isActive ? 'Active' : 'Inactive'} 
                                  size="small" 
                                  color={group.isActive ? 'success' : 'default'}
                                  sx={{ fontWeight: 500 }}
                                />
                                <Chip 
                                  label={`Cycle ${group.currentCycle}`} 
                                  size="small" 
                                  variant="outlined"
                                  sx={{ fontWeight: 500 }}
                                />
                              </Box>
                            </Box>
                            <IconButton 
                              edge="end" 
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedGroup(group);
                              }}
                              sx={{
                                color: '#1976d2',
                                '&:hover': {
                                  backgroundColor: 'rgba(25, 118, 210, 0.04)',
                                }
                              }}
                            >
                              <SettingsIcon />
                            </IconButton>
                          </Box>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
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
    </Box>
  );
};

export default Dashboard;