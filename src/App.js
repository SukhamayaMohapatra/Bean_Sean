import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Box from "@mui/material/Box";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Dashboard from "./components/Dashboard";
import Dashboard2 from "./components/Dashboard2";
import Feedback from "./components/Feedback";

function App() {
  return (
    <Box
      sx={{
        backgroundImage: `url(${"./images/coffee_image.png"})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top",
        height: "90rem",
        backgroundSize: "contain",
      }}
    >
      <Header />
      <HeroSection />
      <About />
      <Dashboard />
      <Dashboard2 />
      <Feedback />
      <Footer />
    </Box>
  );
}

export default App;
