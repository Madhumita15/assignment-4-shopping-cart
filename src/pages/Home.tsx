import { Box, Button, Typography } from "@mui/material";
import { useContext } from "react";
import { CreateProductContext } from "../context/CreateProductContext";
import Container from "@mui/material/Container";
import type { Product } from "../typescript/interface/product.interface";
import { toast } from "sonner";
import Lottie from "lottie-react";
import errorAnaimation from '../assets/lottie/No-Data.json'
import loadingAnimation from '../assets/lottie/Loading animation.json'

const Home = () => {
  const context = useContext(CreateProductContext);
  if (!context) {
    throw new Error("Product context is not provided");
  }
  const { state, dispatch } = context;
  console.log("state on home.tsx",state);

  const handleAddToCart = (product: Product) => {
    dispatch({ type: "ADD_ITEM", payload: product });
    toast.success("Product is added to cart")
  };
  return (
    <>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            paddingBottom: "80px",
            gap: 6,
            paddingTop: "100px",
          }}
        >
          {
            state?.loading  && <Box sx={{width: '500px', height: '500px', marginLeft: '350px'}} ><Lottie animationData={loadingAnimation} /></Box>
          }
          {
            state?.error && <Box sx={{width: '400px', height: '400px', marginLeft: '400px'}}>
              <Lottie animationData={errorAnaimation} />
              </Box>
          }
          {state?.list.map((item) => (
            <Box
              key={item.id}
              sx={{
                width: "310px",
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                "&:hover":{
                  boxShadow:'0 8px 32px #c5d6e5'
                  
                }
              }}
            >
              <Typography variant="h5" sx={{color: '#c91d8a', fontWeight: 'bold'}}>{item.title}</Typography>
              <Box sx={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                 <img src={item.thumbnail} alt={item.title} width={200}/>
              </Box>
             
              <Typography variant="h6" sx={{color: '#4e0bb9', fontWeight: 'bold'}}>₹{item.price}</Typography>
              <Typography variant="body2">
                {item.description.slice(0, 70)}...
              </Typography>


              <Button
                onClick={() => handleAddToCart(item)}
                sx={{ marginTop: "20px",fontWeight: 'bold', background: 'linear-gradient(to right, #c91d8a, #8756d5)', "&:hover":  {
                  background: 'linear-gradient(to right, #8756d5, #c91d8a )'
                }}}
                variant="contained"
              >
                Add To Cart
              </Button>
            </Box>
          ))}
        </Box>
      </Container>
    </>
  );
};
export default Home;
