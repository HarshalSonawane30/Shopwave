import { createTheme } from "@mui/material";

const customeTheme = createTheme({
  palette: {
    mode: "light", // This sets the theme to dark mode
    primary: {
      main: "#3157D5",

    },
    secondary: {
      main: "#FF8A65",
      contrastText: "#ffffff", 
    },
   
   
  },
});

export default customeTheme;