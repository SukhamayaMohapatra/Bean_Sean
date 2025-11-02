import Box from "@mui/material/Box";
import CardMedia from "@mui/material/CardMedia";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Button from "@mui/material/Button";

const Feedback = () => {
  return (
    <>
      <Box>
        <Typography
          sx={{
            marginTop: "100px",
            fontFamily: "Playfair Display",
            fontSize: "54px",
            fontWeight: "Bold",
            color: "#603809",
            textAlign: "center",
          }}
        >
          Our coffee perfection feedback
        </Typography>
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontSize: "20px",
            color: "#707070",
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          Our customers has amazing things to say about us
        </Typography>
        <CardMedia
          sx={{
            height: "272px",
            width: "698px",
            transform: "scaleX(-1)",
            marginLeft: "1200px",
            marginBottom: "-150px",
          }}
          component="img"
          image="./images/coffee_blast.png"
          alt="Coffee Beans Cup"
        />
        <Stack
          direction={"row"}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Button
            sx={{
              width: "82px",
              height: "82px",
              bgcolor: "#F9C06A",
              borderRadius: "12px",
            }}
          >
            <ArrowBackIcon sx={{ color: "#603809" }} />{" "}
          </Button>
          <Box
            sx={{
              width: "980px",
              height: "574px",
              bgcolor: "#fcf4eaff",
              marginLeft: "-20px",
              marginRight: "-20px",
            }}
          >
            <CardMedia
              component={"image"}
              image="./images/colon.png"
              alt="colon img"
              sx={{
                width: "150px",
                height: "110px",
                marginTop: "50px",
                marginLeft: "50px",
              }}
            />
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "18px",
                fontWeight: "Bold",
                color: "#707070",
                marginTop: "50px",
                textAlign: "center",
                width: "780px",
                height: "185px",
                marginLeft: "90px",
              }}
            >
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset.....
            </Typography>
            <Typography
              sx={{
                marginTop: "px",
                fontFamily: "Playfair Display",
                fontSize: "54px",
                fontWeight: "Bold",
                color: "#603809",
                textAlign: "center",
              }}
            >
              Jonny Thomas
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "20px",
                fontWeight: "Bold",
                color: "#707070",
                textAlign: "center",
              }}
            >
              Project Manager
            </Typography>
            <CardMedia
              component={"image"}
              image="./images/Avatar.png"
              alt="avatar img"
              sx={{
                width: "112px",
                height: "112px",
                borderRadius: "12px",
                marginBottom: "-80px",
                marginLeft: "430px",
              }}
            />
          </Box>
          <Button
            sx={{
              width: "82px",
              height: "82px",
              bgcolor: "#F9C06A",
              borderRadius: "12px",
            }}
          >
            <ArrowForwardIcon sx={{ color: "#603809" }} />
          </Button>
        </Stack>

        <CardMedia
          sx={{
            height: "272px",
            width: "698px",
            marginTop: "-280px",
          }}
          component="img"
          image="./images/coffee_blast.png"
          alt="Coffee Beans Cup"
        />
      </Box>
    </>
  );
};

export default Feedback;
