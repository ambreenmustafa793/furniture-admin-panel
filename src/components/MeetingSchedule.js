import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Card, CardContent, Typography, Button, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, IconButton, Grid,
  Snackbar, Alert, Divider
} from '@mui/material';
import { Add, Delete, Schedule, People, LocationOn } from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const MeetingSchedule = () => {
  const { colors } = useTheme();
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      title: 'Weekly Sales Review',
      date: '2024-05-20',
      time: '10:00 AM',
      duration: '1 hour',
      attendees: 'Alice Johnson, Bob Smith',
      location: 'Conference Room A',
      status: 'Upcoming'
    },
    {
      id: 2,
      title: 'Inventory Planning',
      date: '2024-05-21',
      time: '2:30 PM',
      duration: '45 min',
      attendees: 'Bob Smith, Emma Brown',
      location: 'Zoom',
      status: 'Upcoming'
    },
    {
      id: 3,
      title: 'Customer Support Sync',
      date: '2024-05-22',
      time: '11:00 AM',
      duration: '30 min',
      attendees: 'Carol Davis, Olivia Walker',
      location: 'Teams',
      status: 'Upcoming'
    }
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });
  const [formData, setFormData] = useState({
    title: '', date: '', time: '', duration: '', attendees: '', location: ''
  });

  // Calculate stats
  const totalUpcoming = meetings.filter(m => m.status === 'Upcoming').length;
  // Find most frequent attendee
  const getAllAttendees = () => {
    const attendeeList = meetings.flatMap(m => m.attendees.split(',').map(a => a.trim()));
    const freq = {};
    attendeeList.forEach(a => { freq[a] = (freq[a] || 0) + 1; });
    let maxCount = 0;
    let mostFrequent = '';
    for (const [name, count] of Object.entries(freq)) {
      if (count > maxCount) {
        maxCount = count;
        mostFrequent = name;
      }
    }
    return mostFrequent || 'None';
  };
  const mostAttendedMember = getAllAttendees();

  const addMeeting = () => {
    if (!formData.title || !formData.date || !formData.time) {
      setSnackbar({ open: true, message: 'Please fill required fields', severity: 'error' });
      return;
    }
    setMeetings([
      ...meetings,
      {
        id: meetings.length + 1,
        ...formData,
        status: 'Upcoming'
      }
    ]);
    setOpenDialog(false);
    setFormData({ title: '', date: '', time: '', duration: '', attendees: '', location: '' });
    setSnackbar({ open: true, message: 'Meeting scheduled successfully!', severity: 'success' });
  };

  const deleteMeeting = (id) => {
    setMeetings(meetings.filter(m => m.id !== id));
    setSnackbar({ open: true, message: 'Meeting deleted', severity: 'info' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
        <Typography variant="h4" style={{ color: colors.text, fontWeight: '400' }}>Meeting Schedule</Typography>
        <Button variant="contained" onClick={() => setOpenDialog(true)} startIcon={<Add />} style={{ background: colors.accent, color: '#FFFFFF' }}>
          Schedule Meeting
        </Button>
      </div>

      {/* Meetings List (vertical, card per meeting) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '30px' }}>
        {meetings.map((meeting, idx) => (
          <motion.div
            key={meeting.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
              <CardContent>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                  <Typography variant="h6" style={{ color: colors.accent, fontWeight: 'bold' }}>{meeting.title}</Typography>
                  <IconButton onClick={() => deleteMeeting(meeting.id)} size="small" style={{ color: colors.error }}>
                    <Delete />
                  </IconButton>
                </div>

                <div style={{ marginTop: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Schedule style={{ color: colors.textMuted, fontSize: '18px' }} />
                    <Typography variant="body2" style={{ color: colors.text }}>
                      {meeting.date} at {meeting.time}
                    </Typography>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <People style={{ color: colors.textMuted, fontSize: '18px' }} />
                    <Typography variant="body2" style={{ color: colors.text }}>
                      Attendees: {meeting.attendees}
                    </Typography>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <LocationOn style={{ color: colors.textMuted, fontSize: '18px' }} />
                    <Typography variant="body2" style={{ color: colors.text }}>
                      Location: {meeting.location}
                    </Typography>
                  </div>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>
                    Duration: {meeting.duration}
                  </Typography>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Stats Section */}
      <Divider style={{ background: colors.border, margin: '20px 0' }} />
      <Grid container spacing={3} style={{ marginTop: '10px' }}>
        <Grid item xs={12} sm={6}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent style={{ textAlign: 'center' }}>
              <Typography variant="h3" style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{totalUpcoming}</Typography>
              <Typography variant="body2" style={{ color: colors.textMuted }}>Total Upcoming Meetings</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card style={{ background: colors.cardGradient, borderRadius: '16px', border: `1px solid ${colors.border}` }}>
            <CardContent style={{ textAlign: 'center' }}>
              <Typography variant="h5" style={{ color: colors.accent, fontWeight: 'bold' }}>{mostAttendedMember}</Typography>
              <Typography variant="body2" style={{ color: colors.textMuted }}>Most Attended Member</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add Meeting Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle style={{ background: colors.accent, color: '#FFFFFF' }}>Schedule Meeting</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Title"
            margin="normal"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
          <TextField
            fullWidth
            type="date"
            margin="normal"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
          <TextField
            fullWidth
            type="time"
            margin="normal"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
          <TextField
            fullWidth
            label="Duration"
            margin="normal"
            placeholder="1 hour"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
          <TextField
            fullWidth
            label="Attendees (comma separated)"
            margin="normal"
            value={formData.attendees}
            onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
          <TextField
            fullWidth
            label="Location"
            margin="normal"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            sx={{ input: { color: colors.text }, label: { color: colors.textMuted } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={addMeeting} variant="contained" style={{ background: colors.accent, color: '#FFFFFF' }}>
            Schedule
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </motion.div>
  );
};

export default MeetingSchedule;