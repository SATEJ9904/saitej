import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  createTheme,
  ThemeProvider,
  CssBaseline,
  Avatar,
  Chip,
  Paper,
  IconButton,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  TextField,
  DialogActions,
  Alert,
  Badge,
  useMediaQuery,
} from "@mui/material";

import {
  Speed,
  Security,
  CloudDone,
  Restaurant,
  PlayArrow,
  CheckCircle,
  ArrowForward,
  Devices,
  ReceiptLong,
  BusinessCenter,
  Email,
  Phone,
  WhatsApp,
  Engineering,
  Place,
  SupportAgent,
  Star,
  Hotel,
  BedroomParent,
  Inventory,
  PictureAsPdf,
  Download,
} from "@mui/icons-material";

import LOGO_PATH from "./assets/logo.png";
// --- ASSETS ---
// Ensure this path is correct in your project

// --- THEME: CORPORATE BLUE & WHITE ---
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0D47A1", // Professional Deep Blue
      light: "#5472d3",
      dark: "#002171",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#FF6D00", // Energetic Orange for Call to Actions
    },
    background: {
      default: "#FFFFFF",
      paper: "#F8F9FA",
    },
    text: {
      primary: "#1A2027",
      secondary: "#455A64",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, color: "#0D47A1", letterSpacing: "-1px" },
    h2: { fontWeight: 700, color: "#1A2027" },
    h3: { fontWeight: 600 },
    button: { fontWeight: 700, textTransform: "none", borderRadius: 8 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { padding: "10px 24px", fontSize: "1rem", borderRadius: "8px" },
        containedPrimary: {
          boxShadow: "0 4px 12px rgba(13, 71, 161, 0.2)",
          "&:hover": { boxShadow: "0 6px 16px rgba(13, 71, 161, 0.3)" },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          border: "1px solid #E0E0E0",
          transition: "transform 0.3s ease-in-out",
          "&:hover": {
            transform: "translateY(-5px)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
          },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          "@media (min-width:600px)": {
            paddingLeft: "24px",
            paddingRight: "24px",
          },
        },
      },
    },
  },
});

// --- PURCHASE FORM COMPONENT ---
const PurchaseForm = ({ open, handleClose, plan }) => {
  const [formData, setFormData] = useState({
    ownerName: "",
    restaurantName: "",
    phone: "",
    email: "",
    address: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const subject = `Activation Request: ${plan} Plan (1 Month Free) - ${formData.restaurantName}`;
    const body = `
      I would like to activate the ${plan} Plan with the 1-Month Free Trial.
      
      Owner Name: ${formData.ownerName}
      Restaurant Name: ${formData.restaurantName}
      Phone: ${formData.phone}
      Email: ${formData.email}
      Location for Setup: ${formData.address}
      
      Customization Request: ${formData.message}
    `;

    window.location.href = `mailto:info@saitejsolutions.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    handleClose();
    alert("Request generated! Please check your email app to hit send.");
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ bgcolor: "primary.main", color: "white" }}>
        Claim Your 1 Month Free Trial
      </DialogTitle>
      <DialogContent sx={{ pt: 3 }}>
        <DialogContentText sx={{ my: 2 }}>
          <strong>No Online Confusion.</strong> Fill this form, and our team
          will call you to schedule an <strong>On-Site Installation</strong> at
          your restaurant.
        </DialogContentText>

        <TextField
          autoFocus
          margin="dense"
          name="ownerName"
          label="Owner Name"
          fullWidth
          variant="outlined"
          onChange={handleChange}
        />
        <TextField
          margin="dense"
          name="restaurantName"
          label="Restaurant Name"
          fullWidth
          variant="outlined"
          onChange={handleChange}
        />
        <TextField
          margin="dense"
          name="phone"
          label="WhatsApp Number"
          type="tel"
          fullWidth
          variant="outlined"
          onChange={handleChange}
        />
        <TextField
          margin="dense"
          name="address"
          label="Restaurant Location (City/Area)"
          fullWidth
          variant="outlined"
          onChange={handleChange}
        />
        <TextField
          margin="dense"
          name="message"
          label="Any Customizations Required?"
          multiline
          rows={2}
          fullWidth
          variant="outlined"
          onChange={handleChange}
        />
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="secondary"
          size="large"
        >
          Schedule My Setup
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// --- MAIN COMPONENTS ---

const Navbar = () => (
  <AppBar
    position="sticky"
    color="default"
    elevation={0}
    sx={{
      bgcolor: "rgba(255,255,255,0.95)",
      borderBottom: "1px solid #E0E0E0",
      backdropFilter: "blur(10px)",
    }}
  >
    <Container maxWidth="xl">
      <Toolbar
        sx={{
          height: 80,
          justifyContent: "space-between",
          px: { xs: 0, md: 2 },
        }}
      >
        <Stack direction="row" alignItems="center" spacing={3.5}>
          <Avatar
            src={LOGO_PATH}
            variant="rounded"
            sx={{ width: { xs: 45, md: 55 }, height: { xs: 55, md: 75 } }}
          >
            S
          </Avatar>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
                color: "primary.main",
                lineHeight: 1,
                fontSize: { xs: "1.3rem", md: "2rem" },
              }}
            >
              SAITEJ
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                letterSpacing: 1,
                fontWeight: "bold",
                fontSize: { xs: "1rem", md: "1.2rem" },
              }}
            >
              SOLUTIONS
            </Typography>
          </Box>
        </Stack>
        <Stack
          direction="row"
          spacing={3}
          alignItems="center"
          sx={{ display: { xs: "none", md: "flex" } }}
        >
          <Button color="inherit" href="#features">
            Features
          </Button>
          <Button color="inherit" href="#service">
            Our Service
          </Button>
          <Button color="inherit" href="#upcoming">
            Roadmap
          </Button>
          <Button color="inherit" href="/privacy-policy">
            Privacy Policy
          </Button>
          <Button
            variant="contained"
            color="secondary"
            href="demo.html"
            target="_blank"
            startIcon={<PlayArrow />}
          >
            Free Demo
          </Button>
        </Stack>
        {/* Mobile Action Button */}
        <Button
          variant="contained"
          size="small"
          color="secondary"
          href="demo.html"
          target="_blank"
          sx={{ display: { xs: "flex", md: "none" } }}
        >
          Demo
        </Button>
      </Toolbar>
    </Container>
  </AppBar>
);

const Hero = () => (
  <Box
    sx={{
      bgcolor: "#F8F9FA",
      py: { xs: 6, md: 12 },
      position: "relative",
      overflow: "hidden",
    }}
  >
    <Container maxWidth="lg">
      <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
        <Grid item xs={12} md={6} order={{ xs: 2, md: 1 }}>
          <Chip
            label="🎉 1 Month Free Trial on All Plans"
            color="secondary"
            sx={{ mb: 3, width: "fit-content" }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.2rem", md: "3.8rem" },
              mb: 3,
              lineHeight: 1.1,
            }}
          >
            We Don't Just Sell Software. <br />
            <span style={{ color: "#1976D2" }}>We Build Your Business.</span>
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            paragraph
            sx={{
              mb: 5,
              lineHeight: 1.6,
              fontSize: { xs: "1rem", md: "1.25rem" },
            }}
          >
            Forget confusing online tutorials.{" "}
            <strong>We come to your restaurant</strong>, set up the system, and
            train your staff personally.
            <br />
            <br />
            Plus, get your P&L reports delivered to your{" "}
            <strong>WhatsApp</strong> every night.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            <Button
              variant="contained"
              color="primary"
              size="large"
              href="#pricing"
              startIcon={<Place />}
              fullWidth
            >
              Book On-Site Setup
            </Button>
            <Button
              variant="outlined"
              size="large"
              href="demo.html"
              target="_blank"
              fullWidth
            >
              Try Live Demo
            </Button>
          </Stack>
        </Grid>

      </Grid>
    </Container>
  </Box>
);

const ServiceHighlight = () => (
  <Box id="service" sx={{ py: { xs: 8, md: 12 }, bgcolor: "white" }}>
    <Container maxWidth="lg">
      <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
        <Typography
          variant="overline"
          color="secondary"
          fontWeight="bold"
          fontSize="1rem"
        >
          THE SAITEJ PROMISE
        </Typography>
        <Typography
          variant="h2"
          gutterBottom
          sx={{ fontSize: { xs: "2rem", md: "3rem" } }}
        >
          Why We Are Better
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: 600, mx: "auto" }}
        >
          Most software companies send you a login and wish you luck.{" "}
          <strong>We do the heavy lifting.</strong>
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", borderTop: "4px solid #0D47A1" }}>
            <CardContent sx={{ textAlign: "center", p: { xs: 3, md: 4 } }}>
              <Place color="primary" sx={{ fontSize: 50, mb: 2 }} />
              <Typography variant="h5" gutterBottom fontWeight="bold">
                On-Site Setup
              </Typography>
              <Typography variant="body2" color="text.secondary">
                No video calls. Our engineers travel to your location. We
                install the software, configure printers, and test your network.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", borderTop: "4px solid #0D47A1" }}>
            <CardContent sx={{ textAlign: "center", p: { xs: 3, md: 4 } }}>
              <Engineering color="primary" sx={{ fontSize: 50, mb: 2 }} />
              <Typography variant="h5" gutterBottom fontWeight="bold">
                100% Customization
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Need a specific report? A unique bill format? We don't say "no".
                We customize the code to fit Your unique business workflow.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%", borderTop: "4px solid #0D47A1" }}>
            <CardContent sx={{ textAlign: "center", p: { xs: 3, md: 4 } }}>
              <SupportAgent color="primary" sx={{ fontSize: 50, mb: 2 }} />
              <Typography variant="h5" gutterBottom fontWeight="bold">
                Direct On-Call Support
              </Typography>
              <Typography variant="body2" color="text.secondary">
                No chatbots. No ticket systems. You get a direct phone number to
                your account manager.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

const FeaturesGrid = () => (
  <Box id="features" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#F8F9FA" }}>
    <Container maxWidth="lg">
      <Grid container spacing={6} alignItems="center">
        <Grid item xs={12} md={5}>
          <Typography
            variant="h3"
            color="primary"
            gutterBottom
            sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" } }}
          >
            Your Business. One Screen.
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 4,
              lineHeight: 1.5,
              fontSize: { xs: "1rem", md: "1.25rem" },
            }}
          >
            You don't need to be at the restaurant to know what's happening.
          </Typography>
          <List>
            <ListItem disablePadding sx={{ mb: 2 }}>
              <ListItemIcon>
                <WhatsApp style={{ color: "#25D366", fontSize: 28 }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography fontWeight="bold">
                    Automated WhatsApp Reports
                  </Typography>
                }
                secondary="Get Sales, Expense, and Theft PDF reports sent automatically at closing time."
              />
            </ListItem>
            
        <Grid item xs={12} md={6} order={{ xs: 1, md: 2 }} marginY={"10%"}>
          <Typography
            variant="h2"
            gutterBottom
            sx={{ fontSize: { xs: "2rem", md: "3rem" }, color:"#075E54", marginY:"10%" }}

          >
            Whatsapp Integration
          </Typography>
          {/* Visual Representation of WhatsApp Feature */}
          <Paper
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              border: "4px solid #fff",
              bgcolor: "#ECE5DD",
              maxWidth: { xs: "100%", md: 400 },
              mx: "auto",
            }}
          >
            <Box
              sx={{
                bgcolor: "#075E54",
                p: 2,
                color: "white",
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <WhatsApp />
              <Typography variant="subtitle1" fontWeight="bold">
                Business Analytics
              </Typography>
            </Box>
            <Box sx={{ p: 3, minHeight: 300 }}>
              <Paper
                sx={{
                  p: 2,
                  mb: 1,
                  bgcolor: "white",
                  borderRadius: "0px 12px 12px 12px",
                  maxWidth: "95%",
                  alignSelf: "flex-start",
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  Today, 11:55 PM
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  sx={{ mt: 1, color: "#075E54" }}
                >
                  📊 Daily Business Report
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, fontSize: "0.9rem" }}>
                  ✅ Total Sales: ₹42,500
                  <br />
                  ✅ Total Orders: 114
                  <br />
                  ⚠️ Low Inventory: Cheese, Butter
                  <br />
                </Typography>
              </Paper>

              {/* FILE ATTACHMENT VISUAL */}
              <Paper
                sx={{
                  p: 1.5,
                  bgcolor: "white",
                  borderRadius: "0px 12px 12px 12px",
                  maxWidth: "95%",
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  border: "1px solid #e0e0e0",
                }}
              >
                <Box sx={{ bgcolor: "#FFEBEE", p: 1, borderRadius: 1 }}>
                  <PictureAsPdf color="error" />
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" fontWeight="bold">
                    EOD_Report_26Dec.pdf
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    1 Page • 240 KB • PDF
                  </Typography>
                </Box>
                <Download color="action" fontSize="small" />
              </Paper>
              <Typography
                variant="caption"
                sx={{ display: "block", mt: 1, ml: 1, color: "#666" }}
              >
                11:56 PM
              </Typography>
            </Box>
          </Paper>
        </Grid>
            <ListItem disablePadding sx={{ mb: 2 }}>
              <ListItemIcon>
                <CloudDone color="primary" style={{ fontSize: 28 }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography fontWeight="bold">Real-Time Sync</Typography>
                }
                secondary="See live table status from your home."
              />
            </ListItem>
            <ListItem disablePadding>
              <ListItemIcon>
                <Security color="primary" style={{ fontSize: 28 }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography fontWeight="bold">Theft Alerts</Typography>
                }
                secondary="Get notified instantly if a bill is voided or reprinted."
              />
            </ListItem>
          </List>
        </Grid>
        <Grid item xs={12} md={7} width={"100%"}>
          <Grid
            container
            spacing={2}
            alignItems="stretch"
            justifyContent={"center"}
          >
            {[
              {
                icon: <ReceiptLong />,
                title: "GST Billing",
                desc: "Compliance ready",
              },
              {
                icon: <Restaurant />,
                title: "KOT",
                desc: "Zero kitchen errors",
              },
              {
                icon: <BusinessCenter />,
                title: "Inventory",
                desc: "Track every gram",
              },
              {
                icon: <Devices />,
                title: "Multi-device",
                desc: "PC, Tab, or Mobile",
              },
            ].map((f, i) => (
              <Grid
                item
                key={i}
                xs={6} // ✅ Mobile → 2 per row
                sm={6} // ✅ Tablet → 2 per row
                md={6} // ✅ Desktop → 2 per row
                display="flex"
              >
                <Paper
                  elevation={2}
                  sx={{
                    p: 2.5,
                    width: "100%",
                    height: "100%", // ✅ equal height
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    borderRadius: 2,
                    justifyContent: "center",
                  }}
                >
                  <Box
                    sx={{
                      color: "primary.main",
                      fontSize: 28,
                      display: "flex",
                    }}
                  >
                    {f.icon}
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography fontWeight={600} noWrap>
                      {f.title}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {f.desc}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

// --- NEW UPCOMING PRODUCTS SECTION ---
const UpcomingProducts = () => (
  <Box
    id="upcoming"
    sx={{ py: { xs: 8, md: 12 }, bgcolor: "#1A237E", color: "white" }}
  >
    <Container maxWidth="lg">
      <Box textAlign="center" mb={8}>
        <Chip
          label="Coming Soon"
          sx={{ bgcolor: "rgba(255,255,255,0.1)", color: "#4FC3F7", mb: 2 }}
        />
        <Typography
          variant="h2"
          sx={{ color: "white", mb: 2, fontSize: { xs: "2rem", md: "3rem" } }}
        >
          Future Roadmap
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: "#C5CAE9", maxWidth: 600, mx: "auto" }}
        >
          We are expanding the Saitej Ecosystem. Get ready for comprehensive
          solutions for the Hospitality Industry.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {[
          {
            icon: <Hotel fontSize="medium" />,
            title: "Hotel Management System",
            desc: "Complete reservation and front-desk handling.",
          },
          {
            icon: <BedroomParent fontSize="medium" />,
            title: "Lodge Management System",
            desc: "Simplified check-in/out for smaller properties.",
          },
          {
            icon: <Inventory fontSize="medium" />,
            title: "Inventory Management System",
            desc: "Warehouse level stock tracking and supply chain.",
          },
        ].map((prod, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Box
              sx={{
                p: 2,
                border: "1px dashed rgba(255,255,255,0.3)",
                borderRadius: 4,
                textAlign: "center",
                bgcolor: "rgba(255,255,255,0.05)",
                transition: "0.3s",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.1)",
                  borderColor: "white",
                },
              }}
            >
              <Box sx={{ color: "#4FC3F7", mb: 2 }}>{prod.icon}</Box>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                {prod.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "#C5CAE9" }}>
                {prod.desc}
              </Typography>
              <Chip
                label="In Development"
                size="small"
                sx={{
                  mt: 3,
                  bgcolor: "#FF6D00",
                  color: "white",
                  fontWeight: "bold",
                }}
              />
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);

const PricingCard = ({ title, price, period, features, popular, onSelect }) => (
  <Card
    sx={{
      height: "100%",
      position: "relative",
      border: popular ? "2px solid #0D47A1" : "1px solid #E0E0E0",
      transform: popular ? "scale(1.03)" : "none",
      boxShadow: popular ? "0 20px 50px rgba(0,0,0,0.1)" : "none",
      mt: popular ? 0 : { xs: 0, md: 2 }, // Align cards on desktop
    }}
  >
    <Box
      sx={{
        bgcolor: popular ? "secondary.main" : "#4CAF50",
        color: "white",
        textAlign: "center",
        py: 1,
        fontWeight: "bold",
        letterSpacing: 1,
      }}
    >
      {popular ? "BEST VALUE" : "1 MONTH FREE TRIAL"}
    </Box>

    <CardContent sx={{ p: { xs: 3, md: 4 }, textAlign: "center" }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        {title}
      </Typography>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "baseline",
          mb: 1,
        }}
      >
        <Typography variant="h3" color="primary.main">
          ₹{price}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          /{period}
        </Typography>
      </Box>
      <Typography
        variant="caption"
        color="text.secondary"
        display="block"
        mb={3}
      >
        (Competitor Price: ₹{parseInt(price) * 1.5})
      </Typography>

      <List sx={{ mb: 3 }}>
        {features.map((f, i) => (
          <ListItem key={i} sx={{ px: 0, py: 0.5, justifyContent: "center" }}>
            <ListItemIcon sx={{ minWidth: 30 }}>
              <CheckCircle color="primary" fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary={f}
              primaryTypographyProps={{ variant: "body2", fontWeight: 500 }}
            />
          </ListItem>
        ))}
      </List>
      <Button
        variant={popular ? "contained" : "outlined"}
        fullWidth
        onClick={() => onSelect(title)}
        size="large"
        color="primary"
      >
        Start Free Month
      </Button>
    </CardContent>
  </Card>
);

const Footer = () => (
  <Box sx={{ bgcolor: "#0D47A1", color: "white", py: { xs: 6, md: 8 } }}>
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Typography variant="h5" fontWeight="900" gutterBottom>
            SAITEJ SOLUTIONS
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
            The only restaurant software company that visits you personally. We
            build relationships, not just code.
          </Typography>
          <Chip
            label="Made in India"
            sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography variant="h6" gutterBottom>
            Contact Support
          </Typography>
          <Stack spacing={2}>
            <Box display="flex" alignItems="center" gap={1}>
              <Email fontSize="small" /> info@saitejsolutions.com
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <Phone fontSize="small" /> +91 78874 62475
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <WhatsApp fontSize="small" /> +91 78874 62475
            </Box>
          </Stack>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper
            sx={{ p: 2, bgcolor: "rgba(255,255,255,0.1)", color: "white" }}
          >
            <Typography variant="subtitle2" gutterBottom>
              Ready to upgrade?
            </Typography>
            <Typography
              variant="caption"
              display="block"
              mb={2}
              sx={{ opacity: 0.7 }}
            >
              Get the best price in the market. Guaranteed.
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              fullWidth
              href="#pricing"
            >
              Claim Offer
            </Button>
          </Paper>
        </Grid>
      </Grid>
      <Box
        sx={{
          mt: 6,
          pt: 4,
          borderTop: "1px solid rgba(255,255,255,0.2)",
          textAlign: "center",
          opacity: 0.6,
        }}
      >
      
      </Box>
    </Container>
  </Box>
);

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");

  const handleOpenModal = (plan) => {
    setSelectedPlan(plan);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />
      <Hero />
      <ServiceHighlight />
      <FeaturesGrid />
      <UpcomingProducts />

      <Box id="pricing" sx={{ py: { xs: 8, md: 12 }, bgcolor: "white" }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Chip
              label="Limited Time Offer"
              color="secondary"
              size="small"
              sx={{ mb: 1 }}
            />
            <Typography
              variant="h2"
              gutterBottom
              sx={{ fontSize: { xs: "2rem", md: "3rem" } }}
            >
              Best Price Guarantee
            </Typography>
            <Typography variant="body1" color="text.secondary">
              We beat any competitor's price. Plus, enjoy a{" "}
              <strong>1-Month Free Trial</strong> on all plans.
            </Typography>
          </Box>
          <Grid
            container
            spacing={4}
            alignItems="center"
            justifyContent={"center"}
          >
            <Grid item xs={12} md={4}>
              <PricingCard
                title="Monthly"
                price="799"
                period="mo"
                features={[
                  "Daily WhatsApp Analytics",
                  "On-Site Setup Included",
                  "On-Call Support",
                  "Full POS Access",
                ]}
                onSelect={handleOpenModal}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <PricingCard
                title="Yearly"
                price="7999"
                period="yr"
                popular
                features={[
                  "Everything in Monthly",
                  "Free Inventory Module",
                  "Priority Customization",
                  "Dedicated Account Manager",
                  "Save ₹1,589 Instantly",
                ]}
                onSelect={handleOpenModal}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <PricingCard
                title="Quarterly"
                price="2099"
                period="qtr"
                features={[
                  "Daily WhatsApp Analytics",
                  "On-Site Setup Included",
                  "On-Call Support",
                  "Quarterly Business Audit",
                ]}
                onSelect={handleOpenModal}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Footer />

      <PurchaseForm
        open={modalOpen}
        handleClose={handleCloseModal}
        plan={selectedPlan}
      />
    </ThemeProvider>
  );
}

export default App;
