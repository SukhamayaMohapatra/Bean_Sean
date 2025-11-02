import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

const Header = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AppBar position="fixed" sx={{ bgcolor: "black" }}>
          <Toolbar>
            <Typography
              sx={{
                fontFamily: "Clicker Script",
                fontWeight: "regular",
                fontSize: "35px",
                textTransform: "none",
              }}
            >
              Bean Sean
            </Typography>
            <Box
              sx={{
                display: "flex",
                marginLeft: "550px",
                gap: "70px",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Clicker-Script",
                  fontWeight: "400",
                  textTransform: "none",
                  color: "1E1E1E",
                }}
              >
                Home
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Clicker-Script",
                  fontWeight: "400",
                  textTransform: "none",
                  color: "1E1E1E",
                }}
              >
                Menu
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Clicker-Script",
                  fontWeight: "400",
                  textTransform: "none",
                  color: "1E1E1E",
                }}
              >
                About Us
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Clicker-Script",
                  fontWeight: "400",
                  textTransform: "none",
                  color: "1E1E1E",
                }}
              >
                Contact Us
              </Typography>
            </Box>
            <Button
              sx={{
                fontFamily: "Clicker-Script",
                fontWeight: "400",
                textTransform: "none",
                color: "white",
                marginLeft: "530px",
              }}
            >
              SignIn
            </Button>
            <Button
              sx={{
                fontFamily: "Clicker-Script",
                textTransform: "none",
                bgcolor: "#F9C06A",
                borderRadius: "24px",
                color: "#1E1E1E",
                marginLeft: "20px",
                width: "100px",
                height: "40px",
              }}
            >
              SignUp
            </Button>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
};

export default Header;
