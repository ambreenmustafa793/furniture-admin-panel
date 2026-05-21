import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, Typography, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Grid, Chip, Snackbar, Alert, IconButton, Pagination } from '@mui/material';
import { Add, Remove, Warning, CloudUpload, Delete, Inventory as InventoryIcon, Category, AttachMoney } from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const Inventory = () => {
  const { colors } = useTheme();
  const [products, setProducts] = useState([
    { id: 1, name: 'Premium Leather Sofa', category: 'Sofas', stock: 8, minStock: 3, price: 1299, quality: 5, material: 'Italian Leather', warranty: '5 years', status: 'In Stock', image: '/images/sofa.png' },
    { id: 2, name: 'Velvet Fabric Sofa', category: 'Sofas', stock: 5, minStock: 3, price: 899, quality: 4, material: 'Premium Velvet', warranty: '3 years', status: 'In Stock', image: '/images/fabric sofa.png' },
    { id: 3, name: 'Ergonomic Office Chair', category: 'Chairs', stock: 15, minStock: 5, price: 399, quality: 5, material: 'Mesh + Foam', warranty: '5 years', status: 'In Stock', image: '/images/office chair.png' },
    { id: 4, name: 'Extendable Dining Table', category: 'Tables', stock: 5, minStock: 3, price: 899, quality: 5, material: 'Solid Walnut', warranty: '10 years', status: 'In Stock', image: '/images/diningtable.png' },
    { id: 5, name: 'King Size Bed', category: 'Beds', stock: 3, minStock: 3, price: 1299, quality: 5, material: 'Velvet + Wood', warranty: '10 years', status: 'Low Stock', image: '/images/kingsize bed.png' },
    { id: 6, name: 'Marble Coffee Table', category: 'Tables', stock: 3, minStock: 3, price: 599, quality: 5, material: 'Marble + Steel', warranty: '5 years', status: 'Low Stock', image: '/images/coffeeTable.png' },
    { id: 7, name: 'Luxury Armchair', category: 'Chairs', stock: 4, minStock: 3, price: 549, quality: 5, material: 'Velvet + Gold', warranty: '5 years', status: 'In Stock', image: '/images/armchair.png' },
  ]);
  
  const [openDialog, setOpenDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [newProduct, setNewProduct] = useState({ 
    name: '', category: '', stock: 0, price: 0, material: '', warranty: '', 
    image: null 
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setNewProduct({ ...newProduct, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setNewProduct({ ...newProduct, image: null });
  };

  const updateStock = (id, change) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        const newStock = Math.max(0, p.stock + change);
        const status = newStock <= p.minStock ? 'Low Stock' : 'In Stock';
        setSnackbar({ open: true, message: `${p.name} stock updated to ${newStock}`, severity: 'success' });
        return { ...p, stock: newStock, status };
      }
      return p;
    }));
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.category || !newProduct.price) {
      setSnackbar({ open: true, message: 'Please fill required fields', severity: 'error' });
      return;
    }
    const productImage = newProduct.image || '/images/default-product.png';
    setProducts([...products, { 
      id: products.length + 1, 
      name: newProduct.name,
      category: newProduct.category,
      stock: parseInt(newProduct.stock) || 0,
      minStock: 5,
      price: parseInt(newProduct.price),
      quality: 4,
      material: newProduct.material || 'Standard',
      warranty: newProduct.warranty || '1 year',
      status: 'In Stock',
      image: productImage
    }]);
    setOpenDialog(false);
    setNewProduct({ name: '', category: '', stock: 0, price: 0, material: '', warranty: '', image: null });
    setSelectedImage(null);
    setImagePreview(null);
    setSnackbar({ open: true, message: 'Product added successfully!', severity: 'success' });
  };

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  // Stats
  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const lowStockItems = products.filter(p => p.status === 'Low Stock').length;
  const categories = ['all', ...new Set(products.map(p => p.category))];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
      {/* Page Title */}
      <Typography variant="h4" style={{ color: colors.text, fontWeight: '400', marginBottom: '5px' }}>Inventory Management</Typography>
      <Typography variant="body2" style={{ color: colors.textMuted, marginBottom: '20px' }}>Stock & Products Overview</Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} style={{ marginBottom: '25px' }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <InventoryIcon style={{ color: colors.accent, fontSize: '30px' }} />
                <div>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>TOTAL PRODUCTS</Typography>
                  <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold' }}>{totalProducts}</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Category style={{ color: colors.accent, fontSize: '30px' }} />
                <div>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>TOTAL STOCK</Typography>
                  <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold' }}>{totalStock}</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <AttachMoney style={{ color: colors.accent, fontSize: '30px' }} />
                <div>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>INVENTORY VALUE</Typography>
                  <Typography variant="h3" style={{ color: colors.text, fontWeight: 'bold' }}>${(totalValue / 1000).toFixed(0)}K</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card style={{ background: colors.cardGradient, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Warning style={{ color: lowStockItems > 0 ? colors.warning : colors.success, fontSize: '30px' }} />
                <div>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>LOW STOCK</Typography>
                  <Typography variant="h3" style={{ color: lowStockItems > 0 ? colors.warning : colors.success, fontWeight: 'bold' }}>{lowStockItems}</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search, Filter and Add Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <TextField 
            placeholder="Search products..." 
            size="small" 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            sx={{ width: '250px', background: colors.cardGradient, borderRadius: '8px', input: { color: colors.text }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border } } }} 
          />
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ 
              padding: '8px 15px', 
              background: colors.cardGradient, 
              border: `1px solid ${colors.border}`, 
              borderRadius: '8px', 
              color: colors.text,
              outline: 'none'
            }}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>)}
          </select>
        </div>
        <Button variant="contained" onClick={() => setOpenDialog(true)} startIcon={<Add />} style={{ background: colors.accent, color: '#FFFFFF' }}>Add New Product</Button>
      </div>

      {/* Products Grid - Removed Page 2, showing all products on one page */}
      <Grid container spacing={3}>
        {filteredProducts.map(p => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
            <motion.div whileHover={{ y: -5 }}>
              <Card style={{ background: colors.cardGradient, borderRadius: '15px', border: `1px solid ${colors.border}`, height: '100%' }}>
                <CardContent>
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '10px', marginBottom: '10px' }} 
                    onError={(e) => { e.target.src = '/images/default-product.png'; }}
                  />
                  <Typography variant="h6" style={{ color: colors.text, fontSize: '16px', fontWeight: 'bold', marginBottom: '5px' }}>{p.name}</Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted, marginBottom: '5px' }}>{p.category} | {p.material}</Typography>
                  <Typography variant="body2" style={{ color: colors.text, marginBottom: '3px' }}>
                    Stock: <span style={{ color: p.status === 'Low Stock' ? colors.error : colors.success, fontWeight: 'bold' }}>{p.stock}</span>
                  </Typography>
                  <Typography variant="body2" style={{ color: colors.text, marginBottom: '3px' }}>Price: <span style={{ fontWeight: 'bold' }}>${p.price}</span></Typography>
                  <Typography variant="caption" style={{ color: colors.textMuted }}>Warranty: {p.warranty}</Typography>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                    <Button 
                      size="small" 
                      variant="outlined" 
                      onClick={() => updateStock(p.id, -1)} 
                      style={{ borderColor: colors.error, color: colors.error, flex: 1 }}
                    >
                      -
                    </Button>
                    <Button 
                      size="small" 
                      variant="outlined" 
                      onClick={() => updateStock(p.id, 1)} 
                      style={{ borderColor: colors.success, color: colors.success, flex: 1 }}
                    >
                      +
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Add Product Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle style={{ background: colors.accent, color: '#FFFFFF' }}>Add New Product</DialogTitle>
        <DialogContent>
          <div style={{ textAlign: 'center', margin: '15px 0' }}>
            {imagePreview ? (
              <div>
                <img src={imagePreview} alt="Preview" style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '10px', marginBottom: '10px' }} />
                <Button size="small" variant="outlined" onClick={removeImage} startIcon={<Delete />} style={{ borderColor: colors.error, color: colors.error }}>
                  Remove Image
                </Button>
              </div>
            ) : (
              <div>
                <input accept="image/*" style={{ display: 'none' }} id="upload-image" type="file" onChange={handleImageUpload} />
                <label htmlFor="upload-image">
                  <Button variant="outlined" component="span" startIcon={<CloudUpload />} style={{ borderColor: colors.accent, color: colors.accent }}>
                    Upload Product Image
                  </Button>
                </label>
                <Typography variant="caption" display="block" style={{ color: colors.textMuted, marginTop: '5px' }}>
                  Recommended: 300x300px JPG or PNG
                </Typography>
              </div>
            )}
          </div>
          
          <TextField fullWidth label="Product Name" margin="normal" required value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Category" margin="normal" required value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Stock Quantity" type="number" margin="normal" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Price ($)" type="number" margin="normal" required value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Material" margin="normal" value={newProduct.material} onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
          <TextField fullWidth label="Warranty" margin="normal" placeholder="e.g., 2 years" value={newProduct.warranty} onChange={(e) => setNewProduct({ ...newProduct, warranty: e.target.value })} sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={addProduct} variant="contained" style={{ background: colors.accent, color: '#FFFFFF' }}>Add Product</Button>
        </DialogActions>
      </Dialog>
      
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>{snackbar.message}</Alert>
      </Snackbar>
    </motion.div>
  );
};

export default Inventory;