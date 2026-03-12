import {Box} from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#434040",
        padding: "40px",
        display: "flex",
        alignItems: "centetr",
        justifyContent: "center",

      }}
    >
      <Box sx={{color: 'white'}}>@2026;All right Reserved</Box>
    </Box>
  );
};

export default Footer;
