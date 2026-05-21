import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Grid, Card, CardContent, Typography, Button, Chip, TextField,
  Dialog, DialogTitle, DialogContent, DialogActions, IconButton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Snackbar, Alert, Divider, MenuItem
} from '@mui/material';
import {
  Add, Edit, Delete, CheckCircle, Pending, Reply, Warning, TrendingUp
} from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';

const CustomerComplaints = () => {
  const { colors } = useTheme();

  // Sample complaints data (matching your image)
  const [complaints, setComplaints] = useState([
    { id: 'C-001', category: 'Quality', orderRef: '300131', customer: 'John Doe', summary: 'Leather peeling on corner', assignedTo: 'Alice J.', status: 'Processing', date: '2024-01-15' },
    { id: 'C-002', category: 'Delivery', orderRef: '300132', customer: 'Jane Smith', summary: 'Table arrived late, minor scratch', assignedTo: 'Bob S.', status: 'New', date: '2024-01-14' },
    { id: 'C-003', category: 'Warranty', orderRef: '300133', customer: 'Mike Johnson', summary: 'Request replacement of broken leg', assignedTo: 'Carol D.', status: 'On Hold', date: '2024-01-13' },
    { id: 'C-004', category: 'Quality', orderRef: '300134', customer: 'Sarah Wilson', summary: 'Request replacement of broken leg', assignedTo: 'Alice J.', status: 'Processing', date: '2024-01-12' },
    { id: 'C-005', category: 'Delivery', orderRef: '300136', customer: 'Sarah Wilson', summary: 'Table arrived, on corner', assignedTo: 'Carol D.', status: 'New', date: '2024-01-11' },
    { id: 'C-006', category: 'Service', orderRef: '300137', customer: 'Jane Smith', summary: 'Leather peeling on corner', assignedTo: 'Service', status: 'New', date: '2024-01-10' },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });
  const [newComplaint, setNewComplaint] = useState({
    category: '', orderRef: '', customer: '', summary: '', assignedTo: ''
  });

  // Stats calculations
  const totalTickets = complaints.length;
  const avgResolutionTime = 3.2;
  const volumeIncrease = 18;

  // Category distribution for pie chart
  const categoryCounts = {
    Quality: complaints.filter(c => c.category === 'Quality').length,
    Delivery: complaints.filter(c => c.category === 'Delivery').length,
    Warranty: complaints.filter(c => c.category === 'Warranty').length,
    Service: complaints.filter(c => c.category === 'Service').length
  };
  const total = Object.values(categoryCounts).reduce((a, b) => a + b, 0);
  const pieData = [
    { name: 'Quality', value: categoryCounts.Quality, color: '#3B82F6', percent: total ? ((categoryCounts.Quality / total) * 100).toFixed(0) : 0 },
    { name: 'Delivery', value: categoryCounts.Delivery, color: '#10B981', percent: total ? ((categoryCounts.Delivery / total) * 100).toFixed(0) : 0 },
    { name: 'Warranty', value: categoryCounts.Warranty, color: '#F59E0B', percent: total ? ((categoryCounts.Warranty / total) * 100).toFixed(0) : 0 },
    { name: 'Service', value: categoryCounts.Service, color: '#EF4444', percent: total ? ((categoryCounts.Service / total) * 100).toFixed(0) : 0 }
  ];

  // My assigned tickets (assigned to current user "Admin")
  const myAssignedTickets = complaints.filter(c => c.assignedTo === 'Alice J.');

  const getStatusColor = (status) => {
    switch(status) {
      case 'New': return '#3B82F6';
      case 'Processing': return '#F59E0B';
      case 'On Hold': return '#8B5CF6';
      case 'Resolved': return '#10B981';
      default: return colors.textMuted;
    }
  };

  const deleteComplaint = (id) => {
    setComplaints(complaints.filter(c => c.id !== id));
    setSnackbar({ open: true, message: 'Complaint deleted', severity: 'info' });
  };

  const addComplaint = () => {
    if (!newComplaint.category || !newComplaint.customer || !newComplaint.summary) {
      setSnackbar({ open: true, message: 'Please fill required fields', severity: 'error' });
      return;
    }
    const newId = `C-${String(complaints.length + 1).padStart(3, '0')}`;
    setComplaints([...complaints, {
      id: newId,
      category: newComplaint.category,
      orderRef: newComplaint.orderRef,
      customer: newComplaint.customer,
      summary: newComplaint.summary,
      assignedTo: newComplaint.assignedTo || 'Unassigned',
      status: 'New',
      date: new Date().toISOString().split('T')[0]
    }]);
    setOpenDialog(false);
    setNewComplaint({ category: '', orderRef: '', customer: '', summary: '', assignedTo: '' });
    setSnackbar({ open: true, message: 'Complaint created successfully', severity: 'success' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
      <Typography variant="h4" style={{ color: colors.text, fontWeight: '400', marginBottom: '5px' }}>Customer Complaints</Typography>
      <Typography variant="body2" style={{ color: colors.textMuted, marginBottom: '20px' }}>Order ID: 300131 | Customer: John Doe</Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} style={{ marginBottom: '25px' }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>ACTIVE TICKETS</Typography>
              <Typography variant="h3" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{totalTickets}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>AVERAGE RESOLUTION TIME</Typography>
              <Typography variant="h3" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{avgResolutionTime} Days</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>COMPLAINT VOLUME TREND (Q2)</Typography>
              <Typography variant="h3" style={{ color: '#10B981', fontWeight: 'bold' }}>+{volumeIncrease}%</Typography>
              <Typography variant="caption" style={{ color: colors.textMuted }}>Vs. Q1</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>RESOLUTION RATE</Typography>
              <Typography variant="h3" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>68%</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Complaint Category Table */}
      <Typography variant="h5" style={{ color: colors.text, fontWeight: '500', marginBottom: '15px' }}>Complaint Category</Typography>
      <TableContainer component={Paper} style={{ borderRadius: '15px', overflow: 'hidden', background: colors.cardGradient, marginBottom: '25px' }}>
        <Table>
          <TableHead style={{ background: colors.accent }}>
            <TableRow>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Ticket ID</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Category</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Order Ref</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Customer</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Summary</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Assigned To</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {complaints.map((complaint) => (
              <motion.tr key={complaint.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <TableCell style={{ color: colors.text }}>{complaint.id}</TableCell>
                <TableCell><Chip label={complaint.category} size="small" style={{ background: '#3B82F6', color: '#FFFFFF' }} /></TableCell>
                <TableCell style={{ color: colors.text }}>{complaint.orderRef}</TableCell>
                <TableCell style={{ color: colors.text }}>{complaint.customer}</TableCell>
                <TableCell style={{ color: colors.text }}>{complaint.summary}</TableCell>
                <TableCell style={{ color: colors.text }}>{complaint.assignedTo}</TableCell>
                <TableCell><Chip label={complaint.status} size="small" style={{ background: getStatusColor(complaint.status), color: '#FFFFFF' }} /></TableCell>
                <TableCell>
                  <IconButton size="small" style={{ color: colors.warning }}><Edit /></IconButton>
                  <IconButton size="small" onClick={() => deleteComplaint(complaint.id)} style={{ color: colors.error }}><Delete /></IconButton>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* My Assigned Tickets Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <Typography variant="h5" style={{ color: colors.text, fontWeight: '500' }}>My Assigned Tickets</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setOpenDialog(true)} style={{ background: colors.accent, color: '#FFFFFF' }}>Create New Complaint Ticket</Button>
      </div>
      <TableContainer component={Paper} style={{ borderRadius: '15px', overflow: 'hidden', background: colors.cardGradient, marginBottom: '25px' }}>
        <Table>
          <TableHead style={{ background: colors.accent }}>
            <TableRow>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Assigned To Me</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {myAssignedTickets.length > 0 ? myAssignedTickets.map((ticket) => (
              <motion.tr key={ticket.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <TableCell style={{ color: colors.text }}>{ticket.id} - {ticket.summary}</TableCell>
                <TableCell><Chip label={ticket.status} size="small" style={{ background: getStatusColor(ticket.status), color: '#FFFFFF' }} /></TableCell>
                <TableCell>
                  <IconButton size="small" style={{ color: colors.success }}><CheckCircle /></IconButton>
                  <IconButton size="small" style={{ color: colors.info }}><Pending /></IconButton>
                </TableCell>
              </motion.tr>
            )) : <TableRow><TableCell colSpan={3} style={{ textAlign: 'center', color: colors.textMuted }}>No tickets assigned</TableCell></TableRow>}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Ticket Distribution (Pie Chart) */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="h6" style={{ color: colors.text, fontWeight: 'bold', marginBottom: '15px' }}>Tickets by Category</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: colors.cardGradient, border: `1px solid ${colors.border}` }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '15px', flexWrap: 'wrap' }}>
                {pieData.map(item => (
                  <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '12px', height: '12px', background: item.color, borderRadius: '2px' }}></span>
                    <Typography variant="body2" style={{ color: colors.text }}>{item.name}: {item.percent}%</Typography>
                  </div>
                ))}
              </div>
              <Divider style={{ margin: '20px 0', background: colors.border }} />
              <div style={{ textAlign: 'center' }}>
                <Typography variant="h4" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{total}</Typography>
                <Typography variant="body2" style={{ color: colors.textMuted }}>Tickets</Typography>
              </div>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats Summary */}
        <Grid item xs={12} md={6}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="h6" style={{ color: colors.text, fontWeight: 'bold', marginBottom: '15px' }}>Category Breakdown</Typography>
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <Typography variant="body2" style={{ color: colors.text }}>Quality</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>{pieData[0].percent}%</Typography>
                </div>
                <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${pieData[0].percent}%`, height: '100%', background: '#3B82F6' }} />
                </div>
              </div>
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <Typography variant="body2" style={{ color: colors.text }}>Delivery</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>{pieData[1].percent}%</Typography>
                </div>
                <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${pieData[1].percent}%`, height: '100%', background: '#10B981' }} />
                </div>
              </div>
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <Typography variant="body2" style={{ color: colors.text }}>Warranty</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>{pieData[2].percent}%</Typography>
                </div>
                <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${pieData[2].percent}%`, height: '100%', background: '#F59E0B' }} />
                </div>
              </div>
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <Typography variant="body2" style={{ color: colors.text }}>Service</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>{pieData[3].percent}%</Typography>
                </div>
                <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${pieData[3].percent}%`, height: '100%', background: '#EF4444' }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Create New Complaint Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle style={{ background: colors.accent, color: '#FFFFFF' }}>Create New Complaint Ticket</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Category" margin="normal" select value={newComplaint.category} onChange={(e) => setNewComplaint({ ...newComplaint, category: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}>
            <MenuItem value="Quality">Quality</MenuItem>
            <MenuItem value="Delivery">Delivery</MenuItem>
            <MenuItem value="Warranty">Warranty</MenuItem>
            <MenuItem value="Service">Service</MenuItem>
          </TextField>
          <TextField fullWidth label="Order Reference" margin="normal" value={newComplaint.orderRef} onChange={(e) => setNewComplaint({ ...newComplaint, orderRef: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Customer Name" margin="normal" value={newComplaint.customer} onChange={(e) => setNewComplaint({ ...newComplaint, customer: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Summary" margin="normal" multiline rows={3} value={newComplaint.summary} onChange={(e) => setNewComplaint({ ...newComplaint, summary: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Assign To" margin="normal" value={newComplaint.assignedTo} onChange={(e) => setNewComplaint({ ...newComplaint, assignedTo: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={addComplaint} variant="contained" style={{ background: colors.accent, color: '#FFFFFF' }}>Create Ticket</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>{snackbar.message}</Alert>
      </Snackbar>
    </motion.div>
  );
};

export default CustomerComplaints;