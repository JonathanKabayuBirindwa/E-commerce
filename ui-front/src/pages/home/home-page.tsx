import {
  AppBar,
  Box,
  Button,
  Divider,
  Stack,
  Typography,
  TextField,
  Grid,
  Container,
  Toolbar,
  Card,
  Pagination,
} from "@mui/material";

import type React from "react";

import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ViewCompactIcon from "@mui/icons-material/ViewCompact";

import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import VerifiedIcon from "@mui/icons-material/Verified";
import CreditCardIcon from "@mui/icons-material/CreditCard";

import Rating from "@mui/material/Rating";

export const Homepage = function (): React.JSX.Element {
  return (
    <Box
      sx={{
        maxWidth: 1400,
        mx: "auto",
      }}
    >
      <HeroSection />
      <HowSection />
      <FeatureSection />
      <ProductsSection />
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
                    width: {
                      xs: 180,
                      sm: 250,
                      md: 350,
                      lg: 450,
                    },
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
      <Toolbar />

      {/* ---------------------------- HERO SECTION ------------------------- */}

      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ p: 4, minHeight: 400 }}>Left content</Card>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ p: 4, minHeight: 400 }}>Right content</Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

const HowSection = function (): React.JSX.Element {
  const howData = [
    {
      title: "Free Shipping",
      description: "   From all oder over $100",
      icon: <LocalShippingIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Support 24/7",
      description: "Shop with en expert",
      icon: <SupportAgentIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Daily Surpris Offers",
      description: "Save up to 25% off",
      icon: <CardGiftcardIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Affordable Prices",
      description: "Get factory direct price",
      icon: <VerifiedIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Secure Payments",
      description: "Proted payment 100%",
      icon: <CreditCardIcon sx={{ fontSize: 40 }} />,
    },
  ];

  return (
    <Container maxWidth="xl">
      <Box
        sx={{
          py: 4,
          px: 6,
        }}
      >
        <Box
          sx={{
            px: 2,
            display: "flex",
            width: "100%",
            flexWrap: "wrap",
            gap: { xs: 2, md: 5 },
            justifyContent: { xs: "center", md: "space-between" },
            alignItems: "center",
          }}
        >
          {howData.map((how, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                minWidth: 200,
              }}
            >
              {how.icon}
              <Box>
                <Typography
                  sx={{ color: "#111", fontSize: "16px", fontWeight: 600 }}
                >
                  {how.title}
                </Typography>
                <Typography
                  sx={{ color: "#444", fontSize: "12px", fontWeight: 600 }}
                >
                  {how.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
};

const FeatureSection = function (): React.JSX.Element {
  const fakeData = [
    {
      id: 1,
      title: "Smart Television",
      items: 11,
      image:
        "https://images.philips.com/is/image/philipsconsumer/f4516cee83ff4ffcb49eafe20129e3d4?$pnglarge$&wid=1250",
    },
    {
      id: 2,
      title: "Smart Phone",
      items: 25,
      image: "https://m.media-amazon.com/images/I/61VuVU94RnL._AC_SL1500_.jpg",
    },
    {
      id: 3,
      title: "Laptop Pro",
      items: 8,
      image: "https://m.media-amazon.com/images/I/61Qe0euJJZL._AC_SL1500_.jpg",
    },
    {
      id: 4,
      title: "Headphones",
      items: 15,
      image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SL1500_.jpg",
    },
    {
      id: 5,
      title: "Gaming Console",
      items: 5,
      image: "https://m.media-amazon.com/images/I/61-FZkR0YyL._AC_SL1500_.jpg",
    },
    {
      id: 6,
      title: "Smart Watch",
      items: 18,
      image: "https://m.media-amazon.com/images/I/71VQXjN8G+L._AC_SL1500_.jpg",
    },
    {
      id: 7,
      title: "Bluetooth Speaker",
      items: 30,
      image: "https://m.media-amazon.com/images/I/71RZ9zZxSLL._AC_SL1500_.jpg",
    },
    {
      id: 8,
      title: "Camera DSLR",
      items: 6,
      image: "https://m.media-amazon.com/images/I/81RZ3YvQW0L._AC_SL1500_.jpg",
    },
    {
      id: 9,
      title: "Tablet",
      items: 12,
      image: "https://m.media-amazon.com/images/I/61u0y9ADElL._AC_SL1500_.jpg",
    },
    {
      id: 10,
      title: "Gaming Mouse",
      items: 40,
      image: "https://m.media-amazon.com/images/I/61i4y5g3X7L._AC_SL1500_.jpg",
    },
  ];
  return (
    <Container maxWidth="xl">
      <Box
        sx={{
          py: 4,
        }}
      >
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: 3,
            py: 4,
          }}
        >
          <Box
            sx={{
              p: 2,
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(5, 1fr)",
              },
              gap: 3,
            }}
          >
            {fakeData.map((data) => (
              <Box
                key={data.id}
                sx={{ display: "flex ", alignItems: "center" }}
              >
                <Box
                  component="img"
                  src={data.image}
                  alt="photo"
                  sx={{
                    width: 80,
                    height: 50,
                    borderRadius: 2,
                    objectFit: "cover",
                  }}
                />
                <Box sx={{ p: 2 }}>
                  <Typography
                    sx={{ color: "#111", fontSize: "14px", fontWeight: 600 }}
                  >
                    {data.title}
                  </Typography>
                  <Typography
                    sx={{ color: "#444", fontSize: "10px", fontWeight: 600 }}
                  >
                    items {data.items}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Card>
      </Box>
    </Container>
  );
};

const ProductsSection = function (): React.JSX.Element {
  return (
    <Box>
      <Box>
        <Box
          sx={{
            p: 2,
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(5, 1fr)",
            },
            gap: 3,
          }}
        >
          <Card
            sx={{
              borderRadius: 4,
              border: "1px solid #f0f0f0",
              boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
            }}
          >
            <Box
              component="img"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeuNBigdJydOAhG_z4eNXPBJeu2L3gE2-SNw&s"
              alt="photo"
              sx={{
                width: 400,
                height: 200,
                borderRadius: 2,
                objectFit: "cover",
              }}
            />
            <Box sx={{ p: 4 }}>
              <Typography
                sx={{
                  color: "#FDBB2D",
                  fontSize: "14px",
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                HeadPhones
              </Typography>
              <Typography sx={{ fontSize: "10px", fontWeight: 600, mb: 3 }}>
                Kids Headphons Builk 10 _Pack multi colored For
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Rating value={4.5} precision={0.5} readOnly size="small" />
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  (128)
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "end",
                  gap: 0.5,
                  mt: 1,
                }}
              >
                <Typography
                  sx={{
                    color: "#555",
                    fontSize: "10px",
                    fontWeight: 600,
                    textDecoration: "line-through",
                  }}
                >
                  $500000
                </Typography>
                <Typography
                  sx={{ color: "red", fontSize: "12px", fontWeight: 600 }}
                >
                  $500000
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              sx={{
                mx: 2,
                mb: 2,
                borderRadius: 3,
              }}
            >
              Add to Cart
            </Button>
          </Card>
        </Box>
      </Box>
      //pagination
    </Box>
  );
};
