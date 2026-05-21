import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, Grid, Typography, Divider } from '@mui/material';
import { 
  Dashboard as DashboardIcon, 
  ShoppingCart, 
  People, 
  Reviews, 
  ReportProblem, 
  Person, 
  AttachMoney, 
  Stars,
  TrendingUp,
  PieChart as PieChartIcon
} from '@mui/icons-material';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Dashboard = () => {
  const { colors } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Stats data (matching your image)
  const stats = {
    totalOrders: 145,
    pendingOrders: 23,
    totalEmployees: 18,
    presentToday: 14,
    totalRevenue: 87450,
    avgRating: 4.8,
    monthlyRevenue: [12500, 15800, 14200, 18900, 21000, 24500, 27800, 31200, 34500, 37800, 41200, 44500],
    orderStatus: { delivered: 122, pending: 23 }
  };

  const totalOrders = stats.totalOrders;
  const delivered = stats.orderStatus.delivered;
  const pending = stats.orderStatus.pending;
  const deliveredPercent = (delivered / totalOrders) * 100;
  const pendingPercent = (pending / totalOrders) * 100;

  // Pie chart data for order status
  const pieData = [
    { name: 'Delivered', value: delivered, color: '#10B981' },
    { name: 'Pending', value: pending, color: '#F59E0B' }
  ];

  // Sidebar menu items
  const menuItems = [
    { name: 'Dash', icon: <DashboardIcon />, path: '/dashboard' },
    { name: 'Orders', icon: <ShoppingCart />, path: '/orders' },
    { name: 'Staff', icon: <People />, path: '/employees' },
    { name: 'Reviews', icon: <Reviews />, path: '/reviews' },
    { name: 'Complaints', icon: <ReportProblem />, path: '/complaints' },
    { name: 'Users', icon: <Person />, path: '/users' },
  ];

  // Revenue chart data
  const revenueData = stats.monthlyRevenue.map((rev, idx) => ({ month: `${idx + 1}`, revenue: rev }));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', minHeight: '100vh', background: colors.bgGradient }}>
      {/* Sidebar */}
      <div style={{ 
        width: '260px', 
        background: colors.cardGradient, 
        borderRight: `1px solid ${colors.border}`,
        padding: '20px 0',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Logo */}
        <div style={{ padding: '0 20px 20px 20px', borderBottom: `1px solid ${colors.border}`, marginBottom: '20px' }}>
          <Typography variant="h5" style={{ color: colors.accent, fontFamily: 'Georgia, serif', fontWeight: '500' }}>FURNITURA</Typography>
          <Typography variant="caption" style={{ color: colors.textMuted }}>Premium Furniture</Typography>
        </div>

        {/* Menu Items */}
        <div style={{ flex: 1 }}>
          {menuItems.map((item) => (
            <div
              key={item.name}
              onClick={() => navigate(item.path)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 20px',
                margin: '4px 8px',
                borderRadius: '12px',
                cursor: 'pointer',
                background: location.pathname === item.path ? colors.accent : 'transparent',
                color: location.pathname === item.path ? '#FFFFFF' : colors.text,
                transition: 'all 0.2s'
              }}
            >
              {React.cloneElement(item.icon, { style: { fontSize: '22px' } })}
              <Typography variant="body1" style={{ fontWeight: location.pathname === item.path ? '600' : '400' }}>{item.name}</Typography>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding: '20px', borderTop: `1px solid ${colors.border}`, marginTop: 'auto' }}>
          <Typography variant="caption" style={{ color: colors.textMuted }}>© 2024 FURNITURA</Typography>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
        {/* Header with welcome and time */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <Typography variant="h4" style={{ color: colors.text, fontWeight: '500' }}>Dashboard</Typography>
            <Typography variant="body2" style={{ color: colors.textMuted }}>Welcome back, Admin</Typography>
          </div>
          <div style={{ textAlign: 'right', background: colors.cardGradient, padding: '10px 20px', borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <Typography variant="h6" style={{ color: colors.text, fontWeight: 'bold' }}>{time.toLocaleTimeString()}</Typography>
            <Typography variant="caption" style={{ color: colors.textMuted }}>{time.toLocaleDateString()}</Typography>
          </div>
        </div>

        {/* Stats Cards - improved readability */}
        <Grid container spacing={3} style={{ marginBottom: '30px' }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
              <CardContent>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Typography variant="body2" style={{ color: colors.textMuted }}>Total Orders</Typography>
                    <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold', fontSize: '2.5rem' }}>{stats.totalOrders}</Typography>
                    <Typography variant="body2" style={{ color: colors.warning, fontWeight: 'bold' }}>{stats.pendingOrders} Pending</Typography>
                  </div>
                  <ShoppingCart style={{ fontSize: '45px', color: colors.accent, opacity: 0.8 }} />
                </div>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
              <CardContent>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Typography variant="body2" style={{ color: colors.textMuted }}>Employees</Typography>
                    <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold', fontSize: '2.5rem' }}>{stats.totalEmployees}</Typography>
                    <Typography variant="body2" style={{ color: colors.success, fontWeight: 'bold' }}>{stats.presentToday} Present</Typography>
                  </div>
                  <People style={{ fontSize: '45px', color: colors.accent, opacity: 0.8 }} />
                </div>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
              <CardContent>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Typography variant="body2" style={{ color: colors.textMuted }}>Revenue</Typography>
                    <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold', fontSize: '2rem' }}>${stats.totalRevenue.toLocaleString()}</Typography>
                    <Typography variant="body2" style={{ color: colors.success, fontWeight: 'bold' }}>↑ 23% vs last month</Typography>
                  </div>
                  <AttachMoney style={{ fontSize: '45px', color: colors.accent, opacity: 0.8 }} />
                </div>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
              <CardContent>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Typography variant="body2" style={{ color: colors.textMuted }}>Rating</Typography>
                    <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold', fontSize: '2.5rem' }}>{stats.avgRating}</Typography>
                    <Typography variant="body2" style={{ color: colors.accent, fontWeight: 'bold' }}>★★★★★</Typography>
                  </div>
                  <Stars style={{ fontSize: '45px', color: colors.accent, opacity: 0.8 }} />
                </div>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Revenue Trend Chart */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
              <CardContent>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <Typography variant="h6" style={{ color: colors.text, fontWeight: 'bold' }}>Revenue Trend 2024</Typography>
                  <TrendingUp style={{ color: colors.accent }} />
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.accent} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={colors.accent} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke={colors.textMuted} tick={{ fill: colors.textMuted }} />
                    <YAxis stroke={colors.textMuted} tick={{ fill: colors.textMuted }} tickFormatter={(value) => `$${value.toLocaleString()}`} />
                    <Tooltip contentStyle={{ background: colors.cardGradient, border: `1px solid ${colors.border}`, color: colors.text }} />
                    <Area type="monotone" dataKey="revenue" stroke={colors.accent} fill="url(#revenueGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Order Status - Improved readability */}
          <Grid item xs={12} md={4}>
            <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}`, height: '100%' }}>
              <CardContent>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <Typography variant="h6" style={{ color: colors.text, fontWeight: 'bold' }}>Order Status</Typography>
                  <PieChartIcon style={{ color: colors.accent }} />
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: colors.cardGradient, border: `1px solid ${colors.border}`, color: colors.text }} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ textAlign: 'center', marginTop: '15px' }}>
                  <Typography variant="h4" style={{ color: colors.text, fontWeight: 'bold' }}>{totalOrders}</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>Total Orders</Typography>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', marginTop: '15px' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ display: 'inline-block', width: '14px', height: '14px', background: '#10B981', borderRadius: '3px' }}></span>
                        <Typography variant="body2" style={{ color: colors.text }}>Delivered:</Typography>
                      </div>
                      <Typography variant="h5" style={{ color: '#10B981', fontWeight: 'bold' }}>{delivered}</Typography>
                      <Typography variant="caption" style={{ color: colors.textMuted }}>({deliveredPercent.toFixed(0)}%)</Typography>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ display: 'inline-block', width: '14px', height: '14px', background: '#F59E0B', borderRadius: '3px' }}></span>
                        <Typography variant="body2" style={{ color: colors.text }}>Pending:</Typography>
                      </div>
                      <Typography variant="h5" style={{ color: '#F59E0B', fontWeight: 'bold' }}>{pending}</Typography>
                      <Typography variant="caption" style={{ color: colors.textMuted }}>({pendingPercent.toFixed(0)}%)</Typography>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>
    </motion.div>
  );
};

export default Dashboard;