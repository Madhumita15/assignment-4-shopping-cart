import { Box } from "@mui/material";
import { NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { CreateProductContext } from "../context/CreateProductContext";

const Navbar = () => {
  const context = useContext(CreateProductContext);
  if (!context) {
    throw new Error("Product context is not provided");
  }
  const { state } = context;
 

  return (
    <nav
      style={{
        display: "flex",
        padding: "10px",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        background: 'linear-gradient(to right, #1d81c9, #b024e3)',
        borderRadius: "5px",
        gap: "300px",
      }}
    >
      <Box>
        <NavLink
          to={"/"}
          style={{
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "25px",
            color: "white",
          }}
        >
          Shopify
        </NavLink>
      </Box>
      <Box sx={{ display: "flex", gap: 10, alignItems: "center" }}>
        <NavLink
          to={"/"}
          style={{ color: "white", textDecoration: "none", fontSize: "20px" }}
        >
          Home
        </NavLink>
        <NavLink
          style={{ color: "white", textDecoration: "none", fontSize: "20px" }}
          to={"/cart"}
        >
          <Box sx={{ position: "relative" }}>
            {" "}
            <span
              style={{
                position: "absolute",
                right: "-7px",
                fontSize: "30px",
                color: "#140610",
                marginTop: "-19px",
              }}
            >
              {state.cart.length}
            </span>{" "}
            <ShoppingCart />
          </Box>
        </NavLink>
      </Box>
    </nav>
  );
};

export default Navbar;
