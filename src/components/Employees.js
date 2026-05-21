import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Button, Chip, Avatar, Dialog, DialogTitle, DialogContent, 
  TextField, DialogActions, IconButton, Typography, InputAdornment, 
  Box, Rating, MenuItem, Select, FormControl, InputLabel, 
  Snackbar, Alert, Grid, Card, CardContent, Pagination
} from '@mui/material';
import { Edit, Delete, CheckCircle, Cancel, Search, Email, Phone, 
         CalendarMonth, AttachMoney, Chat, Send, Close, Add, TrendingUp } from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const EmployeeChat = ({ employee, onClose }) => {
  const { colors } = useTheme();
  const [messages, setMessages] = useState([
    { id: 1, sender: employee.name, text: `Hi! This is ${employee.name}. How can I help you?`, time: '10:30 AM', isMe: false },
    { id: 2, sender: 'You', text: 'Hello! I need some assistance.', time: '10:32 AM', isMe: true },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { id: messages.length + 1, sender: 'You', text: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isMe: true }]);
      setNewMessage('');
      setTimeout(() => {
        setMessages(prev => [...prev, { id: prev.length + 1, sender: employee.name, text: 'Thanks for your message! I will get back to you shortly.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isMe: false }]);
      }, 1000);
    }
  };

  return (
    <Dialog open={true} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle style={{ background: colors.accent, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Avatar src={employee.avatar} style={{ width: 40, height: 40 }} /> {employee.name}
        <IconButton onClick={onClose} style={{ position: 'absolute', right: 10, top: 10, color: '#FFFFFF' }}><Close /></IconButton>
      </DialogTitle>
      <DialogContent style={{ height: '400px', display: 'flex', flexDirection: 'column', padding: 0, background: colors.bgGradient }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '15px' }}>
          {messages.map((msg) => (
            <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isMe ? 'flex-end' : 'flex-start', marginBottom: '10px' }}>
              <div style={{ maxWidth: '70%', padding: '10px', borderRadius: '10px', background: msg.isMe ? colors.accent : colors.cardGradient, color: msg.isMe ? '#FFFFFF' : colors.text, boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
                <div>{msg.text}</div>
                <div style={{ fontSize: '10px', opacity: 0.6, marginTop: '4px' }}>{msg.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '10px', padding: '15px', borderTop: `1px solid ${colors.border}`, background: colors.cardGradient }}>
          <TextField fullWidth size="small" placeholder={`Message ${employee.name}...`} value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && sendMessage()} sx={{ input: { color: colors.text }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border } } }} />
          <IconButton onClick={sendMessage} style={{ background: colors.accent, color: '#FFFFFF' }}><Send /></IconButton>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const Employees = () => {
  const { colors } = useTheme();
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Alice Johnson', role: 'Sales Manager', department: 'Sales', email: 'alice@furnitura.com', phone: '+1 234 567 8900', status: 'Present', joinDate: '2022-01-15', salary: 75000, performance: 5, tasks: 245, avatar: 'https://randomuser.me/api/portraits/women/1.jpg', description: 'Leads sales team of 8 members' },
    { id: 2, name: 'Bob Smith', role: 'Warehouse Manager', department: 'Operations', email: 'bob@furnitura.com', phone: '+1 234 567 8901', status: 'Present', joinDate: '2022-03-20', salary: 65000, performance: 4, tasks: 189, avatar: 'https://randomuser.me/api/portraits/men/1.jpg', description: 'Manages inventory and logistics' },
    { id: 3, name: 'Carol Davis', role: 'Customer Support Lead', department: 'Support', email: 'carol@furnitura.com', phone: '+1 234 567 8902', status: 'On Leave', joinDate: '2022-06-10', salary: 58000, performance: 5, tasks: 312, avatar: 'https://randomuser.me/api/portraits/women/2.jpg', description: 'Handles customer escalations' },
    { id: 4, name: 'David Wilson', role: 'Delivery Driver', department: 'Logistics', email: 'david@furnitura.com', phone: '+1 234 567 8903', status: 'Present', joinDate: '2022-08-05', salary: 45000, performance: 4, tasks: 567, avatar: 'https://randomuser.me/api/portraits/men/2.jpg', description: 'Delivers furniture to customers' },
    { id: 5, name: 'Emma Brown', role: 'Senior Furniture Assembler', department: 'Assembly', email: 'emma@furnitura.com', phone: '+1 234 567 8904', status: 'Present', joinDate: '2022-10-12', salary: 52000, performance: 5, tasks: 423, avatar: 'https://randomuser.me/api/portraits/women/3.jpg', description: 'Assembles complex furniture' },
    { id: 6, name: 'Frank Miller', role: 'Quality Inspector', department: 'QA', email: 'frank@furnitura.com', phone: '+1 234 567 8905', status: 'Present', joinDate: '2023-01-18', salary: 55000, performance: 4, tasks: 198, avatar: 'https://randomuser.me/api/portraits/men/3.jpg', description: 'Inspects all outgoing products' },
    { id: 7, name: 'Grace Lee', role: 'Store Manager', department: 'Retail', email: 'grace@furnitura.com', phone: '+1 234 567 8906', status: 'On Leave', joinDate: '2023-03-22', salary: 68000, performance: 5, tasks: 267, avatar: 'https://randomuser.me/api/portraits/women/4.jpg', description: 'Manages physical store operations' },
    { id: 8, name: 'Henry Taylor', role: 'Accountant', department: 'Finance', email: 'henry@furnitura.com', phone: '+1 234 567 8907', status: 'Present', joinDate: '2023-05-14', salary: 62000, performance: 4, tasks: 156, avatar: 'https://randomuser.me/api/portraits/men/4.jpg', description: 'Handles finances and payroll' },
    { id: 9, name: 'Ivy Martinez', role: 'Marketing Executive', department: 'Marketing', email: 'ivy@furnitura.com', phone: '+1 234 567 8908', status: 'Present', joinDate: '2023-07-09', salary: 54000, performance: 5, tasks: 189, avatar: 'https://randomuser.me/api/portraits/women/5.jpg', description: 'Manages social media and campaigns' },
    { id: 10, name: 'Jack Robinson', role: 'Delivery Driver', department: 'Logistics', email: 'jack@furnitura.com', phone: '+1 234 567 8909', status: 'Present', joinDate: '2023-09-03', salary: 44000, performance: 3, tasks: 234, avatar: 'https://randomuser.me/api/portraits/men/5.jpg', description: 'Delivers furniture to customers' },
    { id: 11, name: 'Kelly White', role: 'Furniture Assembler', department: 'Assembly', email: 'kelly@furnitura.com', phone: '+1 234 567 8910', status: 'Present', joinDate: '2023-11-11', salary: 48000, performance: 4, tasks: 167, avatar: 'https://randomuser.me/api/portraits/women/6.jpg', description: 'Assembles furniture orders' },
    { id: 12, name: 'Liam Harris', role: 'UI/UX Designer', department: 'Design', email: 'liam@furnitura.com', phone: '+1 234 567 8911', status: 'Present', joinDate: '2024-01-20', salary: 72000, performance: 5, tasks: 89, avatar: 'https://randomuser.me/api/portraits/men/6.jpg', description: 'Designs website and app interfaces' },
    { id: 13, name: 'Mia Clark', role: 'IT Support', department: 'IT', email: 'mia@furnitura.com', phone: '+1 234 567 8912', status: 'Present', joinDate: '2024-02-14', salary: 56000, performance: 4, tasks: 67, avatar: 'https://randomuser.me/api/portraits/women/7.jpg', description: 'Handles technical support' },
    { id: 14, name: 'Noah Lewis', role: 'Delivery Driver', department: 'Logistics', email: 'noah@furnitura.com', phone: '+1 234 567 8913', status: 'On Leave', joinDate: '2024-03-10', salary: 43000, performance: 3, tasks: 45, avatar: 'https://randomuser.me/api/portraits/men/7.jpg', description: 'Delivers furniture to customers' },
    { id: 15, name: 'Olivia Walker', role: 'Customer Support', department: 'Support', email: 'olivia@furnitura.com', phone: '+1 234 567 8914', status: 'Present', joinDate: '2024-04-01', salary: 46000, performance: 4, tasks: 34, avatar: 'https://randomuser.me/api/portraits/women/8.jpg', description: 'Handles customer inquiries' },
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [chatEmployee, setChatEmployee] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });
  const [page, setPage] = useState(1);
  const rowsPerPage = 6;
  const [formData, setFormData] = useState({ name: '', role: '', department: '', email: '', phone: '', salary: '', performance: 3, description: '' });

  const toggleStatus = (id) => {
    setEmployees(employees.map(emp => emp.id === id ? { ...emp, status: emp.status === 'Present' ? 'On Leave' : 'Present' } : emp));
    setSnackbar({ open: true, message: 'Employee status updated', severity: 'success' });
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
    setSnackbar({ open: true, message: 'Employee deleted', severity: 'info' });
  };

  const saveEmployee = () => {
    if (editingEmployee) {
      setEmployees(employees.map(emp => emp.id === editingEmployee.id ? { ...emp, ...formData } : emp));
    } else {
      setEmployees([...employees, { id: employees.length + 1, ...formData, status: 'Present', joinDate: new Date().toISOString().split('T')[0], tasks: 0, avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'women' : 'men'}/${Math.floor(Math.random() * 50)}.jpg` }]);
    }
    setOpenDialog(false);
    setEditingEmployee(null);
    setFormData({ name: '', role: '', department: '', email: '', phone: '', salary: '', performance: 3, description: '' });
    setSnackbar({ open: true, message: 'Employee saved successfully', severity: 'success' });
  };

  const editEmployee = (employee) => {
    setEditingEmployee(employee);
    setFormData(employee);
    setOpenDialog(true);
  };

  const departments = ['all', 'Sales', 'Operations', 'Support', 'Logistics', 'Assembly', 'QA', 'Retail', 'Finance', 'Marketing', 'Design', 'IT'];
  const filteredEmployees = employees.filter(emp => {
    const matchSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || emp.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchDept = departmentFilter === 'all' || emp.department === departmentFilter;
    return matchSearch && matchDept;
  });

  const paginatedEmployees = filteredEmployees.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(filteredEmployees.length / rowsPerPage);

  const presentCount = employees.filter(e => e.status === 'Present').length;
  const leaveCount = employees.filter(e => e.status === 'On Leave').length;
  const totalSalary = employees.reduce((sum, e) => sum + e.salary, 0);

  // Performance trend data for chart
  const performanceData = [
    { month: 'Jan', performance: 4.2 },
    { month: 'Feb', performance: 4.4 },
    { month: 'Mar', performance: 4.5 },
    { month: 'Apr', performance: 4.7 },
    { month: 'May', performance: 4.8 },
    { month: 'Jun', performance: 4.9 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
      {/* Page Title */}
      <Typography variant="h4" style={{ color: colors.text, fontWeight: '400', marginBottom: '5px' }}>Staff Management</Typography>
      <Typography variant="body2" style={{ color: colors.textMuted, marginBottom: '20px' }}>Employee Directory</Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} style={{ marginBottom: '25px' }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>TOTAL EMPLOYEES</Typography>
              <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold' }}>{employees.length}</Typography>
              <Typography variant="caption" style={{ color: colors.success }}>({presentCount} Present)</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>MONTHLY PAYROLL</Typography>
              <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold' }}>${(totalSalary / 1000).toFixed(0)}K</Typography>
              <Typography variant="caption" style={{ color: colors.textMuted }}>${totalSalary.toLocaleString()}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>PERFORMANCE OVERVIEW</Typography>
              <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold' }}>4.8</Typography>
              <Typography variant="caption" style={{ color: colors.accent }}>★★★★★</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>ON LEAVE</Typography>
              <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold' }}>{leaveCount}</Typography>
              <Typography variant="caption" style={{ color: colors.warning }}>Need replacement</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Performance Trend Chart */}
      <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}`, marginBottom: '25px' }}>
        <CardContent>
          <Typography variant="h6" style={{ color: colors.text, marginBottom: '15px' }}>Performance Overview <TrendingUp style={{ color: colors.accent, verticalAlign: 'middle' }} /></Typography>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={performanceData}>
              <XAxis dataKey="month" stroke={colors.textMuted} />
              <YAxis stroke={colors.textMuted} domain={[3, 5]} />
              <Tooltip contentStyle={{ background: colors.cardGradient, border: `1px solid ${colors.border}` }} />
              <Line type="monotone" dataKey="performance" stroke={colors.accent} strokeWidth={2} dot={{ fill: colors.accent }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Search and Add Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
        <TextField 
          placeholder="Search employees..." 
          size="small" 
          value={searchTerm} 
          onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} 
          InputProps={{ startAdornment: <InputAdornment position="start"><Search style={{ color: colors.textMuted }} /></InputAdornment> }} 
          sx={{ width: '300px', background: colors.cardGradient, borderRadius: '8px', input: { color: colors.text }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border } } }} 
        />
        <Button variant="contained" onClick={() => setOpenDialog(true)} startIcon={<Add />} style={{ background: colors.accent, color: '#FFFFFF' }}>Create New Employee</Button>
      </div>

      {/* Employees Table */}
      <TableContainer component={Paper} style={{ borderRadius: '15px', overflow: 'hidden', background: colors.cardGradient, marginBottom: '20px' }}>
        <Table>
          <TableHead style={{ background: colors.accent }}>
            <TableRow>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Employee Name</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Role / Dept</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Contact Info</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Performance</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Join Date</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Salary</TableCell>
              <TableCell style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedEmployees.map((employee) => (
              <motion.tr key={employee.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <TableCell>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Avatar src={employee.avatar} />
                    <div>
                      <Typography style={{ color: colors.text, fontWeight: 'bold' }}>{employee.name}</Typography>
                      <Typography variant="caption" style={{ color: colors.textMuted }}>{employee.description}</Typography>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Typography style={{ color: colors.text }}>{employee.role}</Typography>
                  <Chip label={employee.department} size="small" variant="outlined" style={{ marginTop: '4px', borderColor: colors.border, color: colors.textMuted }} />
                </TableCell>
                <TableCell>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: colors.textMuted }}><Email fontSize="small" /> {employee.email}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', color: colors.textMuted }}><Phone fontSize="small" /> {employee.phone}</div>
                </TableCell>
                <TableCell>
                  <Rating value={employee.performance} readOnly size="small" />
                  <Typography variant="caption" style={{ color: colors.textMuted }} display="block">{employee.tasks} tasks</Typography>
                </TableCell>
                <TableCell>
                  <Chip label={employee.status} style={{ background: employee.status === 'Present' ? colors.success : colors.warning, color: '#FFFFFF' }} size="small" />
                </TableCell>
                <TableCell>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: colors.textMuted }}><CalendarMonth fontSize="small" /> {employee.joinDate}</div>
                </TableCell>
                <TableCell>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: colors.text }}><AttachMoney fontSize="small" />{employee.salary.toLocaleString()}</div>
                </TableCell>
                <TableCell>
                  <IconButton onClick={() => toggleStatus(employee.id)} size="small" style={{ color: colors.info }} title="Toggle Status">
                    {employee.status === 'Present' ? <Cancel /> : <CheckCircle />}
                  </IconButton>
                  <IconButton onClick={() => editEmployee(employee)} size="small" style={{ color: colors.warning }}><Edit /></IconButton>
                  <IconButton onClick={() => deleteEmployee(employee.id)} size="small" style={{ color: colors.error }}><Delete /></IconButton>
                  <IconButton onClick={() => setChatEmployee(employee)} size="small" style={{ color: colors.success }}><Chat /></IconButton>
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

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle style={{ background: colors.accent, color: '#FFFFFF' }}>{editingEmployee ? 'Edit Employee' : 'Create New Employee'}</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Full Name" margin="normal" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Job Role" margin="normal" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <FormControl fullWidth margin="normal">
            <InputLabel style={{ color: colors.textMuted }}>Department</InputLabel>
            <Select value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} label="Department" style={{ color: colors.text }}>
              <MenuItem value="Sales">Sales</MenuItem><MenuItem value="Operations">Operations</MenuItem><MenuItem value="Support">Support</MenuItem>
              <MenuItem value="Logistics">Logistics</MenuItem><MenuItem value="Assembly">Assembly</MenuItem><MenuItem value="QA">QA</MenuItem>
              <MenuItem value="Retail">Retail</MenuItem><MenuItem value="Finance">Finance</MenuItem><MenuItem value="Marketing">Marketing</MenuItem>
              <MenuItem value="Design">Design</MenuItem><MenuItem value="IT">IT</MenuItem>
            </Select>
          </FormControl>
          <TextField fullWidth label="Email" type="email" margin="normal" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Phone" margin="normal" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Salary" type="number" margin="normal" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: parseInt(e.target.value) })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <Box display="flex" alignItems="center" gap={2} margin="normal">
            <Typography style={{ color: colors.text }}>Performance:</Typography>
            <Rating value={formData.performance} onChange={(e, val) => setFormData({ ...formData, performance: val })} />
          </Box>
          <TextField fullWidth label="Job Description" margin="normal" multiline rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={saveEmployee} variant="contained" style={{ background: colors.accent, color: '#FFFFFF' }}>Save</Button>
        </DialogActions>
      </Dialog>

      {chatEmployee && <EmployeeChat employee={chatEmployee} onClose={() => setChatEmployee(null)} />}
      
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>{snackbar.message}</Alert>
      </Snackbar>
    </motion.div>
  );
};

export default Employees;