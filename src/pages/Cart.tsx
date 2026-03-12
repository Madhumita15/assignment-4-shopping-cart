import { Box, Button, Typography } from "@mui/material";
import { useContext } from "react";
import { CreateProductContext } from "../context/CreateProductContext";
import Container from "@mui/material/Container";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import Lottie from "lottie-react";
import shoppingAnimation from "../assets/lottie/E-commerce Shop Online.json";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate()
  const context = useContext(CreateProductContext);
  if (!context) {
    throw new Error("Product context is not provided");
  }
  const { state, dispatch } = context;
  // console.log("state cart on cart.tsx", state.cart);

  const TotalPrice = state.cart.reduce(
    (accum, curr) => accum + curr.price * (curr.quantity ?? 0),
    0,
  );

  const handleRemove = (id: number) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
    toast.success("Product remove successfully!");
  };

  const handleIncreseQuantity = (id: number) => {
    // console.log(quantity)
    dispatch({ type: "INCREASE_QUANTITY", payload: id });
    toast.success("Product quantity increase");
  };
  const handleDecreaseQuantity = (id: number) => {
    // console.log(quantity)
    dispatch({ type: "DECREASE_QUANTITY", payload: id });
    toast.success("Prduct quantity decrease");
  };
  return (
    <>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            marginTop: "100px",
            marginBottom: "100px",
            gap: 3,
          }}
        >
          {state?.cart.length === 0 && (
            <Box
              sx={{
                width: "500px",
                height: "500px",
                marginLeft: "300px",
                marginTop: "50px",
                display: "flex",
                flexDirection: "column",
                alignItems: 'center'
              }}
            >
              <Lottie animationData={shoppingAnimation} />
              <Button
              onClick={()=> navigate("/")}

                variant="contained"
                sx={{
                  background: "linear-gradient(to right, #c91d8a, #8756d5)",
                  "&:hover": {
                    background: "linear-gradient(to right, #8756d5, #c91d8a )",
                  },
                  width: '50%',
                  marginTop: '30px'
                }}
              >
                continue shopping
              </Button>
            </Box>
          )}
          {state?.cart?.map((cartItem) => (
            <Box
              key={cartItem.id}
              sx={{
                width: "1000px",
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                borderRadius: "5px",
                marginLeft: "80px",
              }}
            >
              <img
                src={cartItem.thumbnail}
                alt={cartItem.title}
                style={{ width: "100px", height: "100px" }}
              />
              <Typography variant="body1">{cartItem.title}</Typography>
              <Typography variant="body1">
                ₹{cartItem.price * (cartItem?.quantity ?? 0)}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  backgroundColor: "#f0ecec",
                  alignItems: "center",
                  borderRadius: "5px",
                }}
              >
                <Button
                  onClick={() => handleIncreseQuantity(cartItem.id)}
                  sx={{ color: "green" }}
                >
                  +
                </Button>
                <Typography variant="h5" sx={{ color: "black" }}>
                  {cartItem.quantity}
                </Typography>
                <Button
                  onClick={() => handleDecreaseQuantity(cartItem.id)}
                  sx={{ color: "red" }}
                >
                  -
                </Button>
              </Box>
              <Button onClick={() => handleRemove(cartItem.id)}>
                <Trash2 style={{ color: "red" }} />
              </Button>
            </Box>
          ))}

          {TotalPrice > 0 && (
            <Box
              sx={{
                textAlign: "center",
                marginTop: "30px",
                fontSize: "30px",
                fontWeight: "bold",
                color: "#091548",
              }}
            >
              TotalPrice: {TotalPrice.toFixed(2)}
            </Box>
          )}
        </Box>
      </Container>
    </>
  );
};
export default Cart;
