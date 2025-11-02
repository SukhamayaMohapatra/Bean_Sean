import Button from "@mui/material/Button";
import CardMedia from "@mui/material/CardMedia";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import React from "react";

const About = () => {
  return (
    <div>
      <Grid
        container
        spacing={10}
        sx={{ marginTop: "300px", marginLeft: "200px" }}
      >
        <Grid>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: "54px",
              fontFamily: "Playfair Display",
              width: "918px",
              height: "93px",
              color: "brown",
              marginTop: "100px",
            }}
          >
            Discover the best coffee
          </Typography>
          <Typography
            sx={{
              color: "#707070",
              fontSize: "20px",
              fontFamily: "Playfair Display",
              width: "718px",
              height: "93px",
            }}
          >
            Bean Scene is a coffee shop that provides you with quality coffee
            that helps boost your productivity and helps build your mood. Having
            a cup of coffee is good, but having a cup of real coffee is greater.
            There is no doubt that you will enjoy this coffee more than others
            you have ever tasted.
          </Typography>
          <Button
            sx={{
              width: "134px",
              height: "48px",
              textTransform: "none",
              bgcolor: "#F9C06A",
              borderRadius: "24px",
              color: "#1E1E1E",
              marginTop: "50px",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            Learn More
          </Button>
        </Grid>
        <Grid sx={{ marginLeft: "40px" }}>
          <CardMedia
            component="img"
            image="./images/cup.png"
            alt="Coffee Beans Cup"
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default About;
