import { Box, Typography } from '@mui/material';

function Footer() {
  return (
    <Box sx={{ bgcolor: 'grey.200', p: 2 }}>
      <Typography variant="body2" color="text.secondary" align="center">
        © 2025 Flipkart Clone
      </Typography>
    </Box>
  );
}

export default Footer;