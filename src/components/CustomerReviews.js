import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Grid, Card, CardContent, Typography, Rating, Avatar, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Chip, Snackbar, Alert, Divider
} from '@mui/material';
import { ThumbUp, Star, Verified } from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const CustomerReviews = () => {
  const { colors } = useTheme();
  const [reviews, setReviews] = useState([
    {
      id: 1,
      customer: 'John Doe',
      rating: 5,
      comment: 'Absolutely stunning sofa! The leather quality is premium and delivery was prompt. Highly recommended!',
      date: '2024-01-15',
      likes: 24,
      verified: true,
      product: 'Premium Leather Sofa',
      category: 'Sofa Quality'
    },
    {
      id: 2,
      customer: 'Jane Smith',
      rating: 5,
      comment: 'Best investment for my home. The dining table is solid wood and looks elegant in my dining room.',
      date: '2024-01-14',
      likes: 18,
      verified: true,
      product: 'Extendable Dining Table',
      category: 'Table Design'
    },
    {
      id: 3,
      customer: 'Mike Johnson',
      rating: 4,
      comment: 'Great chair, very comfortable and supports my back. Minor assembly required, but worth it.',
      date: '2024-01-13',
      likes: 12,
      verified: true,
      product: 'Ergonomic Office Chair',
      category: 'Chair Comfort'
    },
    {
      id: 4,
      customer: 'Sarah Wilson',
      rating: 5,
      comment: 'King size bed is massive and sturdy. My back pain has reduced significantly. Worth every penny!',
      date: '2024-01-10',
      likes: 32,
      verified: true,
      product: 'King Size Bed',
      category: 'Bed Quality'
    },
    {
      id: 5,
      customer: 'David Brown',
      rating: 4,
      comment: 'Velvet sofa looks luxurious. Color is exactly as shown. Delivery took 5 days but worth the wait.',
      date: '2024-01-08',
      likes: 9,
      verified: true,
      product: 'Velvet Sofa',
      category: 'Sofa Quality'
    },
    {
      id: 6,
      customer: 'Emily Davis',
      rating: 5,
      comment: 'Amazing customer service! They helped me choose the perfect furniture for my small apartment.',
      date: '2024-01-05',
      likes: 15,
      verified: true,
      product: 'Customer Service',
      category: 'Service'
    },
    {
      id: 7,
      customer: 'Chris Lee',
      rating: 4,
      comment: 'Good quality products. The bookshelf is sturdy and looks great. Assembly instructions could be clearer.',
      date: '2024-01-03',
      likes: 7,
      verified: false,
      product: 'Bookshelf',
      category: 'Storage'
    },
    {
      id: 8,
      customer: 'Anna Martinez',
      rating: 5,
      comment: 'I love my new furniture! The design is modern and fits perfectly with my home decor. Will buy again!',
      date: '2024-01-01',
      likes: 21,
      verified: true,
      product: 'Modern Furniture Set',
      category: 'Design'
    },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });
  const [newReview, setNewReview] = useState({ customer: '', rating: 5, comment: '', product: '' });

  // Summary metrics
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  const verifiedCount = reviews.filter(r => r.verified).length;
  const totalHelpful = reviews.reduce((sum, r) => sum + r.likes, 0);

  const addReview = () => {
    if (!newReview.customer || !newReview.comment) {
      setSnackbar({ open: true, message: 'Please fill all fields', severity: 'error' });
      return;
    }
    setReviews([
      {
        id: reviews.length + 1,
        customer: newReview.customer,
        rating: newReview.rating,
        comment: newReview.comment,
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        verified: true,
        product: newReview.product || 'General Product',
        category: 'General'
      },
      ...reviews
    ]);
    setOpenDialog(false);
    setNewReview({ customer: '', rating: 5, comment: '', product: '' });
    setSnackbar({ open: true, message: 'Review added successfully!', severity: 'success' });
  };

  const likeReview = (id) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, likes: r.likes + 1 } : r));
    setSnackbar({ open: true, message: 'Thanks for your feedback!', severity: 'info' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', flexWrap: 'wrap', gap: '15px' }}>
        <Typography variant="h4" style={{ color: colors.text, fontWeight: '400' }}>Customer Reviews</Typography>
        <Button variant="contained" onClick={() => setOpenDialog(true)} startIcon={<Star />} style={{ background: colors.accent, color: '#FFFFFF' }}>Write a Review</Button>
      </div>

      {/* Summary Stats Cards */}
      <Grid container spacing={3} style={{ marginBottom: '30px' }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>Rating Score</Typography>
              <Typography variant="h3" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{avgRating}</Typography>
              <Rating value={parseFloat(avgRating)} readOnly precision={0.1} size="small" />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>Verified Purchase</Typography>
              <Typography variant="h3" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{verifiedCount}</Typography>
              <Typography variant="caption" style={{ color: colors.success }}>Reviews</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>Helpful (Total)</Typography>
              <Typography variant="h3" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{totalHelpful}</Typography>
              <Typography variant="caption" style={{ color: colors.accent }}>Likes</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="body2" style={{ color: colors.textMuted }}>Category Focus</Typography>
              <Typography variant="h6" style={{ color: colors.text, fontWeight: 'bold' }}>Sofa Quality</Typography>
              <Typography variant="caption" style={{ color: colors.textMuted }}>Table Design</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Individual Reviews */}
      {reviews.map((review, index) => (
        <motion.div
          key={review.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          style={{ marginBottom: '20px' }}
        >
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              {/* Header row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <Typography variant="h6" style={{ color: colors.text, fontWeight: 'bold' }}>{review.customer}</Typography>
                  {review.verified && (
                    <Chip
                      icon={<Verified style={{ fontSize: '14px' }} />}
                      label="Verified Purchase"
                      size="small"
                      style={{ background: colors.success, color: '#FFFFFF', height: '24px' }}
                    />
                  )}
                </div>
                <Rating value={review.rating} readOnly size="small" />
              </div>

              {/* Product name */}
              <Typography variant="body2" style={{ color: colors.textMuted, marginBottom: '12px' }}>
                Product: <span style={{ color: colors.accent, fontWeight: '500' }}>{review.product}</span>
              </Typography>

              {/* Review comment */}
              <Typography variant="body1" style={{ color: colors.textMuted, marginBottom: '15px' }}>
                "{review.comment}"
              </Typography>

              {/* Helpful button */}
              <Button
                size="small"
                onClick={() => likeReview(review.id)}
                startIcon={<ThumbUp />}
                style={{ color: colors.accent }}
              >
                Helpful ({review.likes})
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ))}

      {/* Write Review Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle style={{ background: colors.accent, color: '#FFFFFF' }}>Write a Review</DialogTitle>
        <DialogContent>
          <Rating
            value={newReview.rating}
            onChange={(e, val) => setNewReview({ ...newReview, rating: val })}
            size="large"
            style={{ margin: '20px 0' }}
          />
          <TextField
            fullWidth
            label="Your Name"
            margin="normal"
            value={newReview.customer}
            onChange={(e) => setNewReview({ ...newReview, customer: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
          <TextField
            fullWidth
            label="Product Name"
            margin="normal"
            value={newReview.product}
            onChange={(e) => setNewReview({ ...newReview, product: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Your Review"
            margin="normal"
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={addReview} variant="contained" style={{ background: colors.accent, color: '#FFFFFF' }}>Submit Review</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>{snackbar.message}</Alert>
      </Snackbar>
    </motion.div>
  );
};

export default CustomerReviews;