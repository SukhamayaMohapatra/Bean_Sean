import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import React from "react";

const HeroSection = () => {
  return (
    <Box sx={{ paddingTop: "300px", textAlign: "left", marginLeft: "200px" }}>
      <Typography
        sx={{
          fontFamily: "Playfair Display",
          fontSize: "22px",
          fontWeight: "medium",
          color: "white",
        }}
      >
        We've Got your morning covered with
      </Typography>
      <Typography
        sx={{ fontFamily: "Clicker Script", fontSize: "220px", color: "white" }}
      >
        Coffee
      </Typography>
      <Typography
        sx={{
          fontFamily: "Playfair Display",
          fontSize: "20px",
          fontWeight: "regular",
          color: "white",
          height: "90px",
          width: "503px",
        }}
      >
        It is best to start your day with a cup of coffee. Discover the best
        flavours coffee you will ever have. We provide the best for our
        customers.
      </Typography>
      <Button></Button>
    </Box>
  );
};

export default HeroSection;
