import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Button, Chip, TextField, Select, MenuItem, IconButton, 
  Typography, InputAdornment, Snackbar, Alert, Grid, Card, CardContent,
  Pagination, Divider, Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import { 
  Search, Receipt, Email, CheckCircle, Delete, PictureAsPdf, Download 
} from '@mui/icons-material';
import * as XLSX from 'xlsx';
import { useTheme } from '../contexts/ThemeContext';

const Orders = () => {
  const { colors } = useTheme();
  const [orders, setOrders] = useState([
    { id: 300131, customer: 'John Doe', email: 'john@example.com', product: 'Premium Leather Sofa', quantity: 1, amount: 1299, status: 'pending', orderDate: '2024-01-15' },
    { id: 300132, customer: 'Jane Smith', email: 'jane@example.com', product: 'Extendable Dining Table', quantity: 1, amount: 899, status: 'delivered', orderDate: '2024-01-14' },
    { id: 300133, customer: 'Mike Johnson', email: 'mike@example.com', product: 'Ergonomic Office Chair', quantity: 2, amount: 798, status: 'processing', orderDate: '2024-01-13' },
    { id: 300145, customer: 'Sarah Wilson', email: 'sarah@example.com', product: 'King Size Bed', quantity: 1, amount: 1299, status: 'pending', orderDate: '2024-01-12' },
    { id: 300156, customer: 'David Brown', email: 'david@example.com', product: 'Velvet Sofa', quantity: 1, amount: 899, status: 'pending', orderDate: '2024-01-12' },
    { id: 300167, customer: 'Miller Brown', email: 'miller@example.com', product: 'Velvet Sofa', quantity: 1, amount: 899, status: 'delivered', orderDate: '2024-01-10' },
    { id: 300128, customer: 'Davis Brown', email: 'davis@example.com', product: 'Velvet Sofa', quantity: 1, amount: 899, status: 'delivered', orderDate: '2024-01-10' },
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const rowsPerPage = 7;
  const [openDialog, setOpenDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });
  const [newOrder, setNewOrder] = useState({ customer: '', email: '', product: '', quantity: 1, amount: 0 });

  const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0);
  const totalOrders = orders.length;
  const statusCounts = {
    delivered: orders.filter(o => o.status === 'delivered').length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    cancelled: 0
  };
  const deliveredPercent = totalOrders ? ((statusCounts.delivered / totalOrders) * 100).toFixed(0) : 0;
  const pendingPercent = totalOrders ? ((statusCounts.pending / totalOrders) * 100).toFixed(0) : 0;
  const processingPercent = totalOrders ? ((statusCounts.processing / totalOrders) * 100).toFixed(0) : 0;

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          o.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.id.toString().includes(searchTerm);
    const matchesStatus = filter === 'all' || o.status === filter;
    return matchesSearch && matchesStatus;
  });

  const paginatedOrders = filteredOrders.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(filteredOrders.length / rowsPerPage);

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
    setSnackbar({ open: true, message: `Order #${id} updated to ${newStatus}`, severity: 'success' });
  };

  const deleteOrder = (id) => {
    setOrders(orders.filter(o => o.id !== id));
    setSnackbar({ open: true, message: `Order #${id} deleted`, severity: 'info' });
  };

  const addOrder = () => {
    setOrders([...orders, { id: orders.length + 300100, ...newOrder, status: 'pending', orderDate: new Date().toISOString().split('T')[0] }]);
    setOpenDialog(false);
    setNewOrder({ customer: '', email: '', product: '', quantity: 1, amount: 0 });
    setSnackbar({ open: true, message: 'Order added successfully!', severity: 'success' });
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(orders.map(o => ({ ID: o.id, Customer: o.customer, Product: o.product, Quantity: o.quantity, Amount: `$${o.amount}`, Status: o.status, Date: o.orderDate })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Orders');
    XLSX.writeFile(wb, `orders_${new Date().toISOString().split('T')[0]}.xlsx`);
    setSnackbar({ open: true, message: 'Excel file downloaded', severity: 'success' });
    setSnackbar({ open: true, message: 'Excel file downloaded', severity: 'success' });
  };

  const exportToPDF = () => {
    import('jspdf').then(({ default: jsPDF }) => {
      import('jspdf-autotable').then(() => {
        const doc = new jsPDF();
        doc.setFillColor(15, 23, 42);
        doc.rect(0, 0, 210, 40, 'F');
        doc.setTextColor(139, 92, 246);
        doc.setFontSize(20);
        doc.text('FURNITURA', 14, 25);
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(10);
        doc.text('Orders Report', 14, 35);
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(10);
        doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 55);
        doc.text(`Total Orders: ${orders.length}`, 14, 63);
        doc.autoTable({ startY: 75, head: [['ID', 'Customer', 'Product', 'Qty', 'Amount', 'Status']], body: orders.map(o => [o.id, o.customer, o.product, o.quantity, `$${o.amount}`, o.status]), theme: 'striped', headStyles: { fillColor: [139, 92, 246], textColor: [255, 255, 255] }, styles: { fontSize: 9 } });
        doc.save(`orders_${new Date().toISOString().split('T')[0]}.pdf`);
        setSnackbar({ open: true, message: 'PDF downloaded', severity: 'success' });
      });
    });
  };

  const generateInvoice = (order) => {
    import('jspdf').then(({ default: jsPDF }) => {
      import('jspdf-autotable').then(() => {
        const doc = new jsPDF();
        doc.setFillColor(139, 92, 246);
        doc.rect(0, 0, 210, 45, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(24);
        doc.text('FURNITURA', 14, 25);
        doc.setFontSize(10);
        doc.text('Premium Furniture', 14, 35);
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(18);
        doc.text('INVOICE', 14, 60);
        doc.setFontSize(10);
        doc.text(`Invoice #: INV-${order.id}`, 14, 75);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 83);
        doc.text(`Due Date: ${new Date(Date.now() + 30 * 86400000).toLocaleDateString()}`, 14, 91);
        doc.text('Bill To:', 14, 110);
        doc.text(order.customer, 14, 120);
        doc.text(order.email, 14, 128);
        doc.autoTable({ startY: 145, head: [['Product', 'Quantity', 'Unit Price', 'Total']], body: [[order.product, order.quantity, `$${(order.amount / order.quantity).toFixed(2)}`, `$${order.amount}`]], theme: 'striped', headStyles: { fillColor: [139, 92, 246], textColor: [255, 255, 255] } });
        doc.setFontSize(14);
        doc.setTextColor(139, 92, 246);
        doc.text(`Total Amount: $${order.amount}`, 140, doc.lastAutoTable.finalY + 15);
        doc.setTextColor(100, 100, 100);
        doc.setFontSize(9);
        doc.text('Thank you for shopping with FURNITURA!', 14, doc.lastAutoTable.finalY + 35);
        doc.save(`invoice_${order.id}.pdf`);
        setSnackbar({ open: true, message: `Invoice for ${order.customer} downloaded`, severity: 'success' });
      });
    });
  };

  const sendEmail = (order) => {
    setSnackbar({ open: true, message: `Email sent to ${order.email}`, severity: 'info' });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'warning';
      case 'processing': return 'info';
      case 'delivered': return 'success';
      default: return 'default';
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
      <Grid container spacing={3}>
        {/* Main Content - Orders Table */}
        <Grid item xs={12} md={8}>
          <Typography variant="h4" style={{ color: colors.text, fontWeight: '400', marginBottom: '5px' }}>Order Management</Typography>
          <Typography variant="body2" style={{ color: colors.textMuted, marginBottom: '20px' }}>All Management</Typography>

          {/* Quick Stats Card */}
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}`, marginBottom: '25px' }}>
            <CardContent>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <Typography variant="h3" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>${totalRevenue.toLocaleString()}</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>Revenue</Typography>
                  <Typography variant="caption" style={{ color: colors.success }}>↑ 25%</Typography>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Typography variant="h6" style={{ color: colors.text }}>Quick Stats</Typography>
                  <Typography variant="caption" style={{ color: colors.textMuted }}>Last 30 days</Typography>
                </div>
              </div>
            </CardContent>
          </Card>

          <Typography variant="h5" style={{ color: colors.text, fontWeight: '500', marginBottom: '15px' }}>Order Trend 2024</Typography>

          {/* Search and Filter */}
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <TextField 
              placeholder="Search Orders..." 
              size="small" 
              value={searchTerm} 
              onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} 
              InputProps={{ startAdornment: <InputAdornment position="start"><Search style={{ color: colors.textMuted }} /></InputAdornment> }} 
              sx={{ width: '250px', background: colors.cardGradient, borderRadius: '8px', input: { color: colors.text }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border } } }} 
            />
            <Select 
              value={filter} 
              onChange={(e) => { setFilter(e.target.value); setPage(1); }} 
              size="small" 
              sx={{ minWidth: '130px', background: colors.cardGradient, color: colors.text, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border } } }}
            >
              <MenuItem value="all">All Management</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="processing">Processing</MenuItem>
              <MenuItem value="delivered">Delivered</MenuItem>
            </Select>
          </div>

          {/* Orders Table */}
          <TableContainer component={Paper} style={{ borderRadius: '15px', overflow: 'hidden', background: colors.cardGradient, marginBottom: '20px' }}>
            <Table>
              <TableHead style={{ background: colors.accent }}>
                <TableRow>
                  <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Order ID</TableCell>
                  <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Customer Name</TableCell>
                  <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Product</TableCell>
                  <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Qty</TableCell>
                  <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Amount</TableCell>
                  <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Date</TableCell>
                  <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedOrders.map((order) => (
                  <motion.tr key={order.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <TableCell style={{ color: colors.text }}>{order.id}</TableCell>
                    <TableCell style={{ color: colors.text }}>{order.customer}</TableCell>
                    <TableCell style={{ color: colors.text }}>{order.product}</TableCell>
                    <TableCell style={{ color: colors.text }}>{order.quantity}</TableCell>
                    <TableCell style={{ color: colors.text }}>${order.amount}</TableCell>
                    <TableCell><Chip label={order.status} color={getStatusColor(order.status)} size="small" /></TableCell>
                    <TableCell style={{ color: colors.text }}>{order.orderDate}</TableCell>
                    <TableCell>
                      <IconButton onClick={() => generateInvoice(order)} size="small" style={{ color: colors.warning }} title="Invoice"><Receipt /></IconButton>
                      <IconButton onClick={() => sendEmail(order)} size="small" style={{ color: colors.info }} title="Email"><Email /></IconButton>
                      {order.status !== 'delivered' && <IconButton onClick={() => updateOrderStatus(order.id, 'delivered')} size="small" style={{ color: colors.success }}><CheckCircle /></IconButton>}
                      <IconButton onClick={() => deleteOrder(order.id)} size="small" style={{ color: colors.error }}><Delete /></IconButton>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
              <Pagination 
                count={totalPages} 
                page={page} 
                onChange={(e, value) => setPage(value)} 
                sx={{ '& .MuiPaginationItem-root': { color: colors.text, borderColor: colors.border }, '& .Mui-selected': { background: colors.accent, color: '#FFFFFF' } }} 
              />
            </div>
          )}
        </Grid>

        {/* Order Status Sidebar */}
        <Grid item xs={12} md={4}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}`, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" style={{ color: colors.text, fontWeight: 'bold', marginBottom: '20px' }}>Order Status</Typography>
              
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <Typography variant="body2" style={{ color: colors.text }}>Processing</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>{processingPercent}%</Typography>
                </div>
                <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${processingPercent}%`, height: '100%', background: '#3B82F6' }} />
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <Typography variant="body2" style={{ color: colors.text }}>Delivered</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>{deliveredPercent}%</Typography>
                </div>
                <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${deliveredPercent}%`, height: '100%', background: '#10B981' }} />
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <Typography variant="body2" style={{ color: colors.text }}>Pending</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>{pendingPercent}%</Typography>
                </div>
                <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${pendingPercent}%`, height: '100%', background: '#F59E0B' }} />
                </div>
              </div>

              <div style={{ marginBottom: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <Typography variant="body2" style={{ color: colors.text }}>Cancelled</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>0%</Typography>
                </div>
                <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '0%', height: '100%', background: '#EF4444' }} />
                </div>
              </div>

              <hr style={{ borderColor: colors.border, margin: '20px 0' }} />

              <div style={{ textAlign: 'center' }}>
                <Typography variant="h4" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{totalOrders}</Typography>
                <Typography variant="body2" style={{ color: colors.textMuted }}>Total</Typography>
                <Typography variant="h5" style={{ color: '#10B981', fontWeight: 'bold', marginTop: '10px' }}>{statusCounts.delivered}</Typography>
                <Typography variant="body2" style={{ color: colors.textMuted }}>Delivered: {deliveredPercent}%</Typography>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add Order Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle style={{ background: colors.accent, color: '#FFFFFF' }}>New Order</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Customer" margin="normal" value={newOrder.customer} onChange={(e) => setNewOrder({ ...newOrder, customer: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Email" margin="normal" value={newOrder.email} onChange={(e) => setNewOrder({ ...newOrder, email: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Product" margin="normal" value={newOrder.product} onChange={(e) => setNewOrder({ ...newOrder, product: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Quantity" type="number" margin="normal" value={newOrder.quantity} onChange={(e) => setNewOrder({ ...newOrder, quantity: parseInt(e.target.value) })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Amount" type="number" margin="normal" value={newOrder.amount} onChange={(e) => setNewOrder({ ...newOrder, amount: parseInt(e.target.value) })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={addOrder} variant="contained" style={{ background: colors.accent, color: '#FFFFFF' }}>Add</Button>
        </DialogActions>
      </Dialog>
      
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>{snackbar.message}</Alert>
      </Snackbar>
    </motion.div>
  );
};

export default Orders;