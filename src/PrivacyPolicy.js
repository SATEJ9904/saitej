import React from 'react';
import { 
  AppBar, Toolbar, Typography, Container, Box, Paper, 
  Accordion, AccordionSummary, AccordionDetails, List, ListItem, 
  ListItemIcon, ListItemText, Button, Stack, Chip, Divider, 
  createTheme, ThemeProvider, CssBaseline, 
  Avatar
} from '@mui/material';

import {
  ExpandMore, Security, Gavel, Storage, ContactSupport, 
  ArrowBack, Cookie, VerifiedUser, Lock
} from '@mui/icons-material';
import LOGO_PATH from "./assets/logo.png";


// --- THEME (MATCHING YOUR MAIN SITE) ---
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0D47A1', // Professional Deep Blue
    },
    secondary: {
      main: '#FF6D00', // Energetic Orange
    },
    background: {
      default: '#F4F6F8',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A2027',
      secondary: '#455A64',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, color: '#0D47A1' },
    h2: { fontWeight: 700, color: '#1A2027' },
    h4: { fontWeight: 700 },
  },
  components: {
    MuiAccordion: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          border: '1px solid #E0E0E0',
          '&:before': { display: 'none' }, // Remove default line
          '&.Mui-expanded': { margin: '0 0 16px 0' }, // Add space when open
          marginBottom: '16px',
          borderRadius: '12px !important',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 16 }
      }
    }
  },
});

const PolicySection = ({ icon, title, children }) => (
  <Accordion defaultExpanded={false}>
    <AccordionSummary expandIcon={<ExpandMore />}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>
        <Typography variant="h6" fontWeight="bold">{title}</Typography>
      </Stack>
    </AccordionSummary>
    <AccordionDetails sx={{ p: 3, pt: 0 }}>
      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
        {children}
      </Typography>
    </AccordionDetails>
  </Accordion>
);

const Navbar = () => (
  <AppBar position="sticky" color="default" elevation={0} sx={{ bgcolor: 'rgba(255,255,255,0.95)', borderBottom: '1px solid #E0E0E0', backdropFilter: 'blur(10px)' }}>
    <Container maxWidth="lg">
      <Toolbar sx={{ height: 80, justifyContent: 'space-between' }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          {/* Replaced Image with Text for portability */}
          <Avatar
            src={LOGO_PATH}
            variant="rounded"
            sx={{ width: { xs: 45, md: 55 }, height: { xs: 55, md: 75 } }}
          >
            S
          </Avatar>          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', lineHeight: 1 }}>SAITEJ</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 1 }}>LEGAL CENTER</Typography>
          </Box>
        </Stack>
        <Button startIcon={<ArrowBack />} href="/" color="primary" sx={{ fontWeight: 'bold' }}>
          Back to Home
        </Button>
      </Toolbar>
    </Container>
  </AppBar>
);

const Header = () => (
  <Box sx={{ bgcolor: '#0D47A1', color: 'white', py: 10, position: 'relative', overflow: 'hidden' }}>
    {/* Abstract Background Circle */}
    <Box sx={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.05)' }} />
    
    <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
      <Security sx={{ fontSize: 60, mb: 2, opacity: 0.9 }} />
      <Typography variant="h2" sx={{ color: 'white', mb: 2 }}>Privacy Policy</Typography>
      <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400, mb: 4 }}>
        Transparency is our core value. Here is how we protect your data.
      </Typography>
      <Chip label={`Last Updated: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`} sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white' }} />
    </Container>
  </Box>
);

const Content = () => (
  <Container maxWidth="md" sx={{ mt: -6, mb: 10, position: 'relative', zIndex: 3 }}>
    <Paper elevation={3} sx={{ p: { xs: 3, md: 5 } }}>
      
      <Typography paragraph>
        At <strong>Saitej Solutions</strong>, we are committed to maintaining the trust and confidence of our visitors to our web site. In this Privacy Policy, we’ve provided detailed information on when and why we collect your personal information, how we use it, and how we keep it secure.
      </Typography>

      <Divider sx={{ my: 4 }} />

      <PolicySection icon={<Storage />} title="1. Information We Collect">
        We collect information to provide better services to all our users.
        <List dense>
          <ListItem>
            <ListItemIcon><VerifiedUser color="primary" fontSize="small" /></ListItemIcon>
            <ListItemText primary="Personal Details" secondary="Name, Email, Phone Number, and Restaurant Name provided during inquiry." />
          </ListItem>
          <ListItem>
            <ListItemIcon><VerifiedUser color="primary" fontSize="small" /></ListItemIcon>
            <ListItemText primary="Usage Data" secondary="Information on how the software is used (e.g., number of bills generated) to improve performance." />
          </ListItem>
        </List>
      </PolicySection>

      <PolicySection icon={<Gavel />} title="2. How We Use Your Data">
        Your data is used solely for legitimate business purposes:
        <ul>
          <li>To setup and install the Saitej RMS at your physical location.</li>
          <li>To send daily business analytics via WhatsApp (as per your request).</li>
          <li>To provide customer support and technical troubleshooting.</li>
          <li>We <strong>NEVER</strong> sell your data to third-party advertisers.</li>
        </ul>
      </PolicySection>

      <PolicySection icon={<Lock />} title="3. Data Security">
        We implement enterprise-grade security measures including:
        <ul>
          <li><strong>Local Encryption:</strong> Your business data is stored locally on your machine with encryption.</li>
          <li><strong>Secure Transmission:</strong> Any data synced to the cloud uses SSL/TLS encryption.</li>
          <li><strong>Access Control:</strong> Only authorized Saitej support engineers can access your system for maintenance.</li>
        </ul>
      </PolicySection>

      <PolicySection icon={<Cookie />} title="4. Cookies & Tracking">
        Our website uses minimal cookies to improve user experience. We do not use invasive tracking cookies. You may choose to disable cookies in your browser settings, though this may affect some website functionality.
      </PolicySection>

      <PolicySection icon={<ContactSupport />} title="5. Contact Us">
        If you have any questions regarding this Privacy Policy, please contact our Data Protection Officer:
        <Box sx={{ mt: 2, p: 2, bgcolor: '#F5F5F5', borderRadius: 2 }}>
          <strong>Email:</strong> info@saitejsolutions.com<br />
          <strong>Address:</strong> Kolhapur, Maharashtra<br />
          <strong>Phone:</strong> +91 78874 62475
        </Box>
      </PolicySection>

    </Paper>
  </Container>
);

const Footer = () => (
  <Box sx={{ bgcolor: '#F4F6F8', py: 4, textAlign: 'center', borderTop: '1px solid #E0E0E0' }}>
    <Typography variant="body2" color="text.secondary">
      © {new Date().getFullYear()} Saitej Solutions. All rights reserved.
    </Typography>
  </Box>
);

export default function PrivacyPolicy() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />
      <Header />
      <Content />
      <Footer />
    </ThemeProvider>
  );
}