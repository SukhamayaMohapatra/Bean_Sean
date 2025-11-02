import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import React from "react";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { styled } from "@mui/system";
import CardMedia from "@mui/material/CardMedia";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TwitterIcon from "@mui/icons-material/Twitter";
const Footer = () => {
  const NoBorderTextField = styled(TextField)({
    "& .MuiOutlinedInput-notchedOutline": {
      border: "none",
    },
  });

  return (
    <>
      <Box
        sx={{
          marginTop: "100px",
          backgroundImage: `url(${"./images/Group2.png"})`,
          backgroundPosition: "top",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          height: "474px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            paddingTop: "150px",
            fontFamily: "Playfair Display",
            fontSize: "54px",
            fontWeight: "Bold",
            color: "white",
            textAlign: "center",
          }}
        >
          Subscribe to get the Latest News
        </Typography>
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontSize: "20px",
            color: "white",
            textAlign: "center",
          }}
        >
          Don’t miss out on our latest news, updates, tips and special offers
        </Typography>

        <Stack
          direction={"row"}
          sx={{
            bgcolor: "transparent",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "20px",
          }}
        >
          <NoBorderTextField
            variant="outlined"
            placeholder="Enter Your Mail"
            sx={{
              "& .MuiInputBase-input::placeholder": {
                textAlign: "start",
                fontFamily: "Playfair Display",
                fontSize: "20px",
                paddingLeft: "30px",
                marginTop: "30px",
                lineHeight: "normal",
              },
              width: "505px",
              height: "66px",
              bgcolor: "white",
              marginTop: "20px",
            }}
          />

          <Button
            sx={{
              width: "137px",
              height: "66px",
              bgcolor: "#F9C06A",
              color: "#603809",
              fontFamily: "Playfair Display",
              fontSize: "22px",
              fontWeight: "Bold",
              marginTop: "20px",
              textTransform: "none",
            }}
          >
            Subscribe
          </Button>
        </Stack>
        <Stack direction={"row"}>
          <CardMedia
            component={"image"}
            image="./images/cup_plate.png"
            alt="cup plate.png"
            sx={{
              transform: "scaleX(-1)",
              width: "444px",
              height: "558px",
              marginTop: "-180px",
            }}
          />
          <CardMedia
            component={"image"}
            image="./images/cup_plate.png"
            alt="cup plate.png"
            sx={{
              marginLeft: "1200px",
              width: "444px",
              height: "558px",
              marginTop: "-180px",
            }}
          />
        </Stack>
      </Box>

      <Box
        sx={{
          backgroundImage: `url(${"./images/fotter_base.png"})`,
          backgroundPosition: "top",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          height: "374px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Stack
          direction={"row"}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <Stack direction={"column"}>
            <Typography
              sx={{
                textAlign: "center",
                fontFamily: "Clicker Script",
                fontSize: "54px",
                color: "white",
              }}
            >
              Bean Scene
            </Typography>
            <Typography
              sx={{
                textAlign: "left",
                fontSize: "14px",
                fontFamily: "Playfair Display",
                color: "white",
                width: "380px",
                height: "123px",
              }}
            >
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </Typography>
            <Stack direction={"row"} sx={{ gap: "5px" }}>
              <FacebookOutlinedIcon sx={{ color: "white" }} />
              <InstagramIcon sx={{ color: "white" }} />
              <YouTubeIcon sx={{ color: "white" }} />
              <TwitterIcon sx={{ color: "white" }} />
            </Stack>
          </Stack>
          <Stack direction={"column"} sx={{ gap: "20px" }}>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "26px",
                fontWeight: "Bold",
                color: "white",
                marginTop: "50px",
              }}
            >
              About
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              Menu
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              Features
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              News & Blogs
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              Help & Support
            </Typography>
          </Stack>
          <Stack direction={"column"} sx={{ gap: "20px" }}>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "26px",
                fontWeight: "Bold",
                color: "white",
                marginTop: "50px",
              }}
            >
              Company
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              How we Work
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              Terms of Service
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              Pricing
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              FAQ
            </Typography>
          </Stack>
          <Stack direction={"column"} sx={{ gap: "20px" }}>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "26px",
                fontWeight: "Bold",
                color: "white",
                marginTop: "80px",
              }}
            >
              Contact Us
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
                height: "54px",
                width: "332px",
              }}
            >
              Akshya Nagar 1st Block 1st Cross, Rammurthy nagar,
              Bangalore-560016
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              +1 202-918-2132
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              beanscene@mail.com
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                color: "white",
              }}
            >
              www.beanscene.com
            </Typography>
          </Stack>
        </Stack>
        <CardMedia
          component={"image"}
          image="./images/fotter_image.png"
          alt="coffee bean img"
          sx={{
            width: "1900px",
            height: "375px",
            marginTop: "-335px",
          }}
        />
      </Box>
    </>
  );
};

export default Footer;
