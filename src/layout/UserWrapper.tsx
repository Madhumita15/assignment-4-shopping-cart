import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { Box } from "@mui/material";

const UserWrapper = () => {
  return (
    <>
    
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "98vh" }}>
        <Navbar />
        <Box sx={{ flex: 1 }}>
          <Outlet />
        </Box>

        <Box>
          <Footer />
        </Box>
      </Box>

    
    </>
  );
};

export default UserWrapper;
