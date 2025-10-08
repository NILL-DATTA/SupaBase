"use client";

import { Box, Container, Grid, Link, Typography, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        background: "linear-gradient(90deg, #1976d2 0%, #512da8 100%)",
        color: "white",
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* About Section */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom fontWeight={700}>
              MyBrand
            </Typography>
            <Typography variant="body2" color="white" sx={{ opacity: 0.8 }}>
              We are passionate about building modern web applications with beautiful UI and clean UX.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom fontWeight={700}>
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Link href="/" color="inherit" underline="hover">
                Home
              </Link>
              <Link href="/about" color="inherit" underline="hover">
                About
              </Link>
              <Link href="/services" color="inherit" underline="hover">
                Services
              </Link>
              <Link href="/contact" color="inherit" underline="hover">
                Contact
              </Link>
            </Box>
          </Grid>

          {/* Contact Section */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom fontWeight={700}>
              Contact
            </Typography>
            <Typography variant="body2">Email: support@mybrand.com</Typography>
            <Typography variant="body2">Phone: +91 98765 43210</Typography>
            <Box sx={{ mt: 2 }}>
              <IconButton
                color="inherit"
                href="https://facebook.com"
                target="_blank"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                color="inherit"
                href="https://twitter.com"
                target="_blank"
                aria-label="Twitter"
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                color="inherit"
                href="https://linkedin.com"
                target="_blank"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Divider */}
        <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.2)", my: 3 }} />

        {/* Copyright */}
        <Typography
          variant="body2"
          color="white"
          align="center"
          sx={{ opacity: 0.8 }}
        >
          © {new Date().getFullYear()} MyBrand — All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
