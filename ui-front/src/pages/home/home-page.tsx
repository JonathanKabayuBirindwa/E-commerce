import {
  AppBar,
  Box,
  Button,
  Divider,
  Stack,
  Typography,
  TextField,
} from "@mui/material";
import type React from "react";

import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ViewCompactIcon from "@mui/icons-material/ViewCompact";

export const Homepage = function (): React.JSX.Element {
  return (
    <Box>
      <HeroSection />
    </Box>
  );
};

const HeroSection = function (): React.JSX.Element {
  return (
    <Box>
      <AppBar>
        <Box
          sx={{
            py: 1,
            px: 3,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography sx={{ color: "#fff", fontSize: "12px" }}>
              Language
            </Typography>
            |
            <Typography sx={{ color: "#fff", fontSize: "12px" }}>
              +25766323570 +24398240569
            </Typography>
          </Box>

          <Typography sx={{ color: "#fff", fontSize: "12px" }}>
            Free shipping Over $1000 & Free Returne
          </Typography>
        </Box>
        <Divider orientation="horizontal" />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 3,
            py: 1,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Box>
              <Typography
                sx={{ color: "#fff", fontSize: "20px", fontWeight: "bold" }}
              >
                DIGITAL
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex ",
                alignItems: "center",
                borderRadius: 1,
                overflow: "hidden",
              }}
            >
              <Button
                sx={{
                  width: 36,
                  height: 36,
                  background: "#FDBB2D",
                  borderRadius: 0,
                }}
              >
                <SearchIcon />
              </Button>

              <Stack sx={{ height: 36 }}>
                <TextField
                  size="small"
                  sx={{
                    width: 450,
                    backgroundColor: "#fff",

                    "& .MuiOutlinedInput-root": {
                      height: 36,
                      borderRadius: 0,

                      "& fieldset": {
                        border: "none",
                      },

                      "&:hover fieldset": {
                        border: "none",
                      },

                      "&.Mui-focused fieldset": {
                        border: "none",
                      },
                    },
                  }}
                />
              </Stack>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <Typography
                  sx={{ color: "#fff", fontSize: "16px", fontWeight: "600" }}
                >
                  Categorie
                </Typography>
                <ViewCompactIcon sx={{ fontSize: 30 }} />
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <Typography
                  sx={{ color: "#fff", fontSize: "16px", fontWeight: "600" }}
                >
                  Cart
                </Typography>
                <ShoppingCartIcon sx={{ fontSize: 30 }} />
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <Typography
                  sx={{ color: "#fff", fontSize: "16px", fontWeight: "600" }}
                >
                  Acount
                </Typography>
                <PersonIcon sx={{ fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Box>
      </AppBar>

    

    </Box>
  );
};

const HowSection = function (): React.JSX.Element {
  return <Box></Box>;
};

const FeatureSection = function (): React.JSX.Element {
  return <Box></Box>;
};

const ProductsSection = function (): React.JSX.Element {
  return <Box></Box>;
};
