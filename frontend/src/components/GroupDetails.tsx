import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField
} from '@mui/material';
import {
  Group as GroupIcon,
  Add as AddIcon,
  Send as SendIcon
} from '@mui/icons-material';
import { Group, Member, Contribution, Payout } from '../types';
import { useWallet } from '../contexts/WalletContext';
import AddMemberDialog, { MemberFormData } from './AddMemberDialog';

interface GroupDetailsProps {
  group: Group;
  open: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`group-tabpanel-${index}`}
      aria-labelledby={`group-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const GroupDetails: React.FC<GroupDetailsProps> = ({
  group,
  open,
  onClose,
  onUpdate
}) => {
  const { user } = useWallet();
  const [activeTab, setActiveTab] = useState(0);
  const [members, setMembers] = useState<Member[]>([]);
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [contributionAmount, setContributionAmount] = useState('');
  const [addMemberOpen, setAddMemberOpen] = useState(false);

  useEffect(() => {
    if (open) {
      loadGroupData();
    }
  }, [open, group]);

  const loadGroupData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // In a real app, this would load from the blockchain
      // For now, we'll use mock data
      const mockMembers: Member[] = [
        {
          walletAddress: '0x1234567890123456789012345678901234567890',
          name: 'John Doe',
          email: 'john@example.com',
          isActive: true,
          totalContributions: '0.5',
          lastContributionTime: Date.now() / 1000,
          hasReceivedPayout: false,
          payoutOrder: 1
        },
        {
          walletAddress: '0x2345678901234567890123456789012345678901',
          name: 'Jane Smith',
          email: 'jane@example.com',
          isActive: true,
          totalContributions: '0.3',
          lastContributionTime: Date.now() / 1000 - 86400,
          hasReceivedPayout: false,
          payoutOrder: 2
        }
      ];
      
      const mockContributions: Contribution[] = [
        {
          member: '0x1234567890123456789012345678901234567890',
          amount: '0.1',
          timestamp: Date.now() / 1000,
          isProcessed: true
        },
        {
          member: '0x2345678901234567890123456789012345678901',
          amount: '0.1',
          timestamp: Date.now() / 1000 - 86400,
          isProcessed: true
        }
      ];
      
      setMembers(mockMembers);
      setContributions(mockContributions);
      setPayouts([]);
    } catch (err) {
      setError('Failed to load group data');
      console.error('Error loading group data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleContribute = async () => {
    if (!contributionAmount || parseFloat(contributionAmount) <= 0) {
      return;
    }

    try {
      setLoading(true);
      
      // In a real app, this would call the smart contract
      console.log('Contributing:', contributionAmount);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update local state
      const newContribution: Contribution = {
        member: user?.address || '',
        amount: contributionAmount,
        timestamp: Date.now() / 1000,
        isProcessed: true
      };
      
      setContributions(prev => [newContribution, ...prev]);
      setContributionAmount('');
      
      // Update group balance
      onUpdate();
    } catch (err) {
      setError('Failed to contribute');
      console.error('Error contributing:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (memberData: MemberFormData) => {
    try {
      setLoading(true);
      
      // In a real app, this would call the smart contract to add the member
      console.log('Adding member:', memberData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create new member object
      const newMember: Member = {
        walletAddress: memberData.walletAddress,
        name: memberData.name,
        email: memberData.email,
        isActive: true,
        totalContributions: '0',
        lastContributionTime: 0,
        hasReceivedPayout: false,
        payoutOrder: members.length + 1
      };
      
      // Update local state
      setMembers(prev => [...prev, newMember]);
      
      // Update group member count
      onUpdate();
    } catch (err: any) {
      throw new Error(err.message || 'Failed to add member');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const isMember = members.some(member => member.walletAddress === user?.address);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <GroupIcon sx={{ mr: 1 }} />
          <Typography variant="h6">{group.name}</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {group.description}
        </Typography>
      </DialogTitle>

      <DialogContent>
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {!loading && (
          <>
            {/* Group Stats */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
              <Card variant="outlined" sx={{ flex: 1, minWidth: 150 }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Typography variant="h6" color="primary">
                    {group.balance} ETH
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Balance
                  </Typography>
                </CardContent>
              </Card>

              <Card variant="outlined" sx={{ flex: 1, minWidth: 150 }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Typography variant="h6" color="success.main">
                    {group.memberCount}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Members
                  </Typography>
                </CardContent>
              </Card>

              <Card variant="outlined" sx={{ flex: 1, minWidth: 150 }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Typography variant="h6" color="info.main">
                    {group.contributionAmount} ETH
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Per Contribution
                  </Typography>
                </CardContent>
              </Card>

              <Card variant="outlined" sx={{ flex: 1, minWidth: 150 }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Typography variant="h6" color="warning.main">
                    {group.contributionInterval} days
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Interval
                  </Typography>
                </CardContent>
              </Card>
            </Box>

            {/* Tabs */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={activeTab} onChange={handleTabChange}>
                <Tab label="Overview" />
                <Tab label="Members" />
                <Tab label="Contributions" />
                <Tab label="Payouts" />
              </Tabs>
            </Box>

            {/* Tab Panels */}
            <TabPanel value={activeTab} index={0}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Group Information
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Group Address
                        </Typography>
                        <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>
                          {group.address}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Creator
                        </Typography>
                        <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>
                          {group.creator}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Created
                        </Typography>
                        <Typography variant="body1">
                          {new Date(group.createdAt * 1000).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>

                {isMember && (
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Make Contribution
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <TextField
                          label="Amount (ETH)"
                          type="number"
                          value={contributionAmount}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setContributionAmount(e.target.value)}
                          inputProps={{ min: 0, step: 0.001 }}
                          sx={{ flex: 1 }}
                        />
                        <Button
                          variant="contained"
                          onClick={handleContribute}
                          disabled={!contributionAmount || parseFloat(contributionAmount) <= 0}
                          startIcon={<AddIcon />}
                        >
                          Contribute
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                )}
              </Box>
            </TabPanel>

            <TabPanel value={activeTab} index={1}>
              <Card variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">
                      Members ({members.length})
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() => setAddMemberOpen(true)}
                      disabled={members.length >= group.maxMembers}
                    >
                      Add Member
                    </Button>
                  </Box>
                  <List>
                    {members.map((member) => (
                      <ListItem key={member.walletAddress}>
                        <ListItemText
                          primary={member.name}
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                {member.email}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                                {member.walletAddress}
                              </Typography>
                              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                                <Chip 
                                  label={`${member.totalContributions} ETH`} 
                                  size="small" 
                                  color="primary" 
                                />
                                <Chip 
                                  label={member.isActive ? 'Active' : 'Inactive'} 
                                  size="small" 
                                  color={member.isActive ? 'success' : 'default'} 
                                />
                              </Box>
                            </Box>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </TabPanel>

            <TabPanel value={activeTab} index={2}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Recent Contributions ({contributions.length})
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Member</TableCell>
                          <TableCell>Amount</TableCell>
                          <TableCell>Date</TableCell>
                          <TableCell>Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {contributions.map((contribution, index) => (
                          <TableRow key={index}>
                            <TableCell sx={{ fontFamily: 'monospace' }}>
                              {contribution.member.slice(0, 10)}...
                            </TableCell>
                            <TableCell>{contribution.amount} ETH</TableCell>
                            <TableCell>
                              {new Date(contribution.timestamp * 1000).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Chip 
                                label={contribution.isProcessed ? 'Processed' : 'Pending'} 
                                size="small" 
                                color={contribution.isProcessed ? 'success' : 'warning'} 
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </TabPanel>

            <TabPanel value={activeTab} index={3}>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Card variant="outlined" sx={{ flex: 1, minWidth: 300 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Pending Payouts
                    </Typography>
                    {payouts.length === 0 ? (
                      <Typography variant="body2" color="text.secondary">
                        No pending payouts
                      </Typography>
                    ) : (
                      <List>
                        {payouts.map((payout, index) => (
                          <ListItem key={index}>
                            <ListItemText
                              primary={`${payout.amount} ETH`}
                              secondary={
                                <Box>
                                  <Typography variant="body2" color="text.secondary">
                                    To: {payout.recipient.slice(0, 10)}...
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {new Date(payout.timestamp * 1000).toLocaleDateString()}
                                  </Typography>
                                </Box>
                              }
                            />
                            <ListItemSecondaryAction>
                              <Chip 
                                label={payout.isProcessed ? 'Processed' : 'Pending'} 
                                size="small" 
                                color={payout.isProcessed ? 'success' : 'warning'} 
                              />
                            </ListItemSecondaryAction>
                          </ListItem>
                        ))}
                      </List>
                    )}
                  </CardContent>
                </Card>
                
                <Card variant="outlined" sx={{ flex: 1, minWidth: 300 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Payout History
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      No payout history available
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            </TabPanel>
          </>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Close
        </Button>
        {isMember && (
          <Button variant="contained" startIcon={<SendIcon />}>
            Request Payout
          </Button>
        )}
      </DialogActions>

      {/* Add Member Dialog */}
      <AddMemberDialog
        open={addMemberOpen}
        onClose={() => setAddMemberOpen(false)}
        onAddMember={handleAddMember}
        groupName={group.name}
        currentMemberCount={members.length}
        maxMembers={group.maxMembers}
      />
    </Dialog>
  );
};

export default GroupDetails;