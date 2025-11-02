import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CardMedia from "@mui/material/CardMedia";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const Dashboard2 = () => {
  return (
    <Box>
      <CardMedia
        sx={{
          height: "272px",
          width: "498px",
          transform: "scaleX(-1)",
          marginLeft: "1400px",
        }}
        component="img"
        image="./images/coffee_blast.png"
        alt="Coffee Beans Cup"
      />
      <Box
        sx={{
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontSize: "54px",
            fontWeight: "Bold",
            color: "#603809",
          }}
        >
          Why are we different?
        </Typography>
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontSize: "20px",
            color: "#707070",
          }}
        >
          We don’t just make your coffee, we make your day!
        </Typography>
        <CardMedia
          sx={{
            height: "284px",
            width: "1180px",
            marginLeft: "360px",
            marginTop: "40px",
          }}
          component={"image"}
          image="./images/Group.png"
          alt="coffee description group"
        />
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontSize: "20px",
            color: "#707070",
            marginTop: "20px",
          }}
        >
          Great ideas start with great coffee, Lets help you achieve that
        </Typography>
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontSize: "54px",
            fontWeight: "Bold",
            color: "#603809",
          }}
        >
          Get started today.
        </Typography>
        <Button
          sx={{
            height: "48px",
            width: "134px",
            fontFamily: "Playfair Display",
            bgcolor: "#F9C06A",
            borderRadius: "24px",
            color: "#1E1E1E",
            fontSize: "16px",
            fontWeight: "Bold",
            textTransform: "none",
          }}
        >
          Join Us
        </Button>
      </Box>
      <Box
        sx={{
          marginTop: "100px",
          backgroundImage: `url(${"./images/Group2.png"})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top",
          height: "800px",
          backgroundSize: "contain",
        }}
      >
        <Stack direction={"row"} sx={{ gap: "30px" }}>
          <Stack
            direction={"column"}
            sx={{ marginLeft: "150px", marginTop: "120px" }}
          >
            <Typography
              sx={{
                marginTop: "100px",
                fontFamily: "Playfair Display",
                fontSize: "54px",
                fontWeight: "Bold",
                color: "white",
                width: "575px",
                height: "144px",
              }}
            >
              Get a chance to have an Amazing morning
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "20px",
                color: "#707070",
                marginTop: "20px",
                width: "409px",
                height: "68px",
              }}
            >
              We are giving you are one time opportunity to experience a better
              life with coffee.
            </Typography>
            <Button
              sx={{
                marginTop: "20px",
                textTransform: "none",
                height: "48px",
                width: "134px",
                borderRadius: "24px",
                bgcolor: "#F9C06A",
                fontFamily: "Playfair Display",
                color: "#1E1E1E",
                fontSize: "16px",
                fontWeight: "Bold",
              }}
            >
              Order Now
            </Button>
          </Stack>

          <CardMedia
            sx={{
              height: "650px",
              width: "370px",
              marginLeft: "400px",
              marginTop: "100px",
            }}
            image="./images/coffee-cup.png"
            alt="cofee mug"
          />
        </Stack>
      </Box>
      <CardMedia
        sx={{
          width: "533px",
          height: "574px",
          marginTop: "-580px",
          marginLeft: "1370px",
        }}
        component={"image"}
        image="./images/coffee_bean.png"
        alt="coffee beans image"
      />
    </Box>
  );
};

export default Dashboard2;
