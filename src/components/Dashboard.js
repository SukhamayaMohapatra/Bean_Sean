import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const Dashboard = () => {
  return (
    <Box>
      <CardMedia
        sx={{ height: "272px", width: "498px" }}
        component="img"
        image="./images/coffee_blast.png"
        alt="Coffee Beans Cup"
      />
      <Box
        sx={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontSize: "54px",
            color: "#603809",
            fontWeight: "Bold",
            textAlign: "center",
          }}
        >
          Enjoy a new blend of coffee style
        </Typography>
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontSize: "20px",
            color: "#707070",
            textAlign: "center",
          }}
        >
          Explore all flavours of coffee with us. There is always a new cup
          worth experiencing
        </Typography>
      </Box>
      <Stack
        direction={"row"}
        sx={{
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50px",
          gap: "30px",
        }}
      >
        <Stack direction={"column"}>
          <Card
            sx={{
              height: "364px",
              width: "280px",
              boxShadow: "none",
            }}
          >
            <CardMedia
              component="img"
              image="./images/coffee1.png"
              alt="Coffee Beans Cup"
            />
            <CardContent sx={{ bgcolor: "#f6dcb5ff" }}>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#603809",

                  fontSize: "22px",
                  fontWeight: "Bold",
                }}
              >
                Cappuccino
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#1E1E1E",
                  fontSize: "16px",
                }}
              >
                Coffee 50% | Milk 50%
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#603809",
                  fontSize: "18px",
                  fontWeight: "Bold",
                }}
              >
                $8.50
              </Typography>
            </CardContent>
          </Card>
          <Button
            sx={{
              fontFamily: "Playfair Display",
              textTransform: "none",
              fontWeight: "Bold",
              fontSize: "16px",
              bgcolor: "#F9C06A",
              width: "134px",
              height: "48px",
              borderRadius: "24px",
              color: "#1E1E1E",
              marginLeft: "80px",
              top: "-30px",
            }}
          >
            Order Now
          </Button>
        </Stack>
        <Stack direction={"column"}>
          <Card
            sx={{
              height: "364px",
              width: "280px",
              boxShadow: "none",
            }}
          >
            <CardMedia
              component="img"
              image="./images/coffee2.png"
              alt="Coffee Beans Cup"
            />
            <CardContent sx={{ bgcolor: "#f6dcb5ff" }}>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#603809",

                  fontSize: "22px",
                  fontWeight: "Bold",
                }}
              >
                Cappuccino
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#1E1E1E",
                  fontSize: "16px",
                }}
              >
                Coffee 50% | Milk 50%
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#603809",
                  fontSize: "18px",
                  fontWeight: "Bold",
                }}
              >
                $8.50
              </Typography>
            </CardContent>
          </Card>
          <Button
            sx={{
              fontFamily: "Playfair Display",
              textTransform: "none",
              fontWeight: "Bold",
              fontSize: "16px",
              bgcolor: "#F9C06A",
              width: "134px",
              height: "48px",
              borderRadius: "24px",
              color: "#1E1E1E",
              marginLeft: "80px",
              top: "-30px",
            }}
          >
            Order Now
          </Button>
        </Stack>
        <Stack direction={"column"}>
          <Card
            sx={{
              height: "364px",
              width: "280px",
              boxShadow: "none",
            }}
          >
            <CardMedia
              component="img"
              image="./images/coffee3.png"
              alt="Coffee Beans Cup"
            />
            <CardContent sx={{ bgcolor: "#f6dcb5ff" }}>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#603809",

                  fontSize: "22px",
                  fontWeight: "Bold",
                }}
              >
                Cappuccino
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#1E1E1E",
                  fontSize: "16px",
                }}
              >
                Coffee 50% | Milk 50%
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#603809",
                  fontSize: "18px",
                  fontWeight: "Bold",
                }}
              >
                $8.50
              </Typography>
            </CardContent>
          </Card>
          <Button
            sx={{
              fontFamily: "Playfair Display",
              textTransform: "none",
              fontWeight: "Bold",
              fontSize: "16px",
              bgcolor: "#F9C06A",
              width: "134px",
              height: "48px",
              borderRadius: "24px",
              color: "#1E1E1E",
              marginLeft: "80px",
              top: "-30px",
            }}
          >
            Order Now
          </Button>
        </Stack>
        <Stack direction={"column"}>
          <Card
            sx={{
              height: "364px",
              width: "280px",
              boxShadow: "none",
            }}
          >
            <CardMedia
              component="img"
              image="./images/coffee4.png"
              alt="Coffee Beans Cup"
            />
            <CardContent sx={{ bgcolor: "#f6dcb5ff" }}>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#603809",

                  fontSize: "22px",
                  fontWeight: "Bold",
                }}
              >
                Cappuccino
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#1E1E1E",
                  fontSize: "16px",
                }}
              >
                Coffee 50% | Milk 50%
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontFamily: "Playfair Display",
                  color: "#603809",
                  fontSize: "18px",
                  fontWeight: "Bold",
                }}
              >
                $8.50
              </Typography>
            </CardContent>
          </Card>
          <Button
            sx={{
              fontFamily: "Playfair Display",
              textTransform: "none",
              fontWeight: "Bold",
              fontSize: "16px",
              bgcolor: "#F9C06A",
              width: "134px",
              height: "48px",
              borderRadius: "24px",
              color: "#1E1E1E",
              marginLeft: "80px",
              top: "-30px",
            }}
          >
            Order Now
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default Dashboard;
