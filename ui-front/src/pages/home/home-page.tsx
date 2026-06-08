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
  PaginationItem,
  useTheme,
} from "@mui/material";

import type React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Pagination as SwiperPagination } from "swiper/modules";
import Pagination from "@mui/material/Pagination";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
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
import { useEffect, useState } from "react";

export const Homepage = function (): React.JSX.Element {
  return (
    <>
      <Box
        sx={{
          mx: "auto",
        }}
      >
        <HeroSection />
        <HowSection />
        <FeatureSection />
        <ProductsSection />
      </Box>
      <Footer />
    </>
  );
};

const HeroSection = function (): React.JSX.Element {
  interface TypeHero {
    id: number | string;
    image: string;
    title: string;
    description: string;
  }
  const dataHero: TypeHero[] = [
    {
      id: 2,
      image:
        "https://cdn.prod.website-files.com/625949b3bddc40bf2a2b0ce8/698081827ab181d697bf3af3_Te%CC%81le%CC%81phone%20au%20travail.jpg",
      title: "Best computer",
      description: "Discover the latest Computer and accessories.",
    },
    {
      id: 4,
      image:
        "https://us.123rf.com/450wm/tuiphotoengineer/tuiphotoengineer2006/tuiphotoengineer200600014/148686670-joyeux-joyeux-belle-femme-asiatique-portant-des-%C3%A9couteurs-sans-fil-appr%C3%A9ciant-l-%C3%A9coute-de-la-musique.jpg?ver=6",
      title: "New Headphone",
      description: "Discover the latest headphones and accessories.",
    },
  ];

  const cardData: TypeHero[] = [
    {
      id: 4,
      image: "https://medias-assets.ubaldi.com/guides/30/images/smart-tv.jpg",
      title: "new model samart",
      description: "Best arrivage of tv in this point sale",
    },
    {
      id: 5,
      image: "https://medias-assets.ubaldi.com/guides/30/images/smart-tv.jpg",
      title: "new model samart",
      description: "Best arrivage of tv in this point sale",
    },
    {
      id: 6,
      image: "https://medias-assets.ubaldi.com/guides/30/images/smart-tv.jpg",
      title: "new model samart",
      description: "Best arrivage of tv in this point sale",
    },
    {
      id: 3,
      image: "https://medias-assets.ubaldi.com/guides/30/images/smart-tv.jpg",
      title: "new model samart",
      description: "Best arrivage of tv in this point sale",
    },
  ];

  return (
    <Box>
      <AppBar>
        <Box
          sx={{
            py: 1,
            px: 3,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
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
            background: "#DB1414",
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
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  position: "relative",
                }}
              >
                <Typography
                  sx={{
                    color: "#444",
                    background: "#fff",
                    fontSize: "10px",
                    fontWeight: "600",
                    position: "absolute",
                    width: 10,
                    height: 11,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    top: -10,
                    right: 1,
                    borderRadius: 1,
                  }}
                >
                  0
                </Typography>
                <ShoppingCartIcon sx={{ fontSize: 25 }} />
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <Typography
                  sx={{ color: "#fff", fontSize: "16px", fontWeight: "600" }}
                >
                  Sing in
                </Typography>
                {/* <PersonIcon sx={{ fontSize: 30 }} />/// */}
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
        {/* <Container maxWidth="xl">
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <Swiper
                  modules={[Pagination, Autoplay]}
                  pagination={{ clickable: true }}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                  }}
                  loop
                >
                  {dataHero.map((item) => (
                    <SwiperSlide key={item.id}>
                      <Box
                        sx={{
                          height: 450,
                          width: "100%",
                          position: "relative",
                          backgroundImage: `
                            linear-gradient(
                                rgba(0, 0, 0, 0.16),
                                rgba(0, 0, 0, 0.21)
                            ),
                            url(${item.image})
                            `,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      >
                        <Box
                          sx={{
                            position: "absolute",
                            top: "50%",
                            left: {
                              xs: "50%",
                              md: "30%",
                            },
                            transform: "translate(-50%, -50%)",
                            width: {
                              xs: "80%",
                              md: "50%",
                            },
                          }}
                        >
                          <Typography
                            sx={{
                              color: "#fff",
                              fontSize: 14,
                              textTransform: "uppercase",
                              mb: 2,
                            }}
                          >
                            {item.title}
                          </Typography>

                          <Typography
                            variant="h4"
                            sx={{
                              color: "#fff",
                              fontWeight: 700,
                            }}
                          >
                            Special Sale
                          </Typography>

                          <Typography
                            sx={{
                              color: "#fff",
                              mt: 2,
                            }}
                          >
                            {item.description}
                          </Typography>

                          <Button variant="contained" sx={{ mt: 3 }}>
                            Shop Now
                          </Button>
                        </Box>
                      </Box>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box>
                <Box
                  sx={{
                    display: "grid",
                    gap: 2,
                    gridTemplateColumns: {
                      xs: "1fr",
                      md: "repeat(2, 1fr)",
                    },
                    height: 450,
                  }}
                >
                  {cardData.map((item) => (
                    <Box
                      key={item.id}
                      sx={{
                        height: '100%',
                        width: "100%",
                        position: "relative",
                        borderRadius: 3,
                        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.37), rgba(0, 0, 0, 0.06)), url(${item.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        objectFit: "cover",
                      }}
                    >
                      <Box
                        sx={{
                          //   backgroundColor:'red',
                          position: "absolute",
                          top: "50%",
                          left: "30%",
                          transform: "translate(-50%, -50%)",
                          width: "50%",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 10,
                            textTransform: "uppercase",
                            mb: 0.5,
                            color: "#fff",
                            fontWeight: "600",
                          }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          variant="h4"
                          sx={{
                            fontSize: 20,
                            textTransform: "Capitalise",
                            fontWeight: "600",
                          }}
                        >
                          Speciale sale
                        </Typography>
                        <Typography
                          sx={{ mt: 2, fontSize: 10, fontWeight: 500 }}
                        >
                          {item.description}
                        </Typography>
                        <Button variant="contained" sx={{ mt: 3 }}>
                          Shop Now
                        </Button>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container> */}
        <Container maxWidth="xl">
          <Grid container spacing={2} alignItems="stretch">
            {/* LEFT - SWIPER */}

            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: { xs: 300, md: 350 }, overflow: "hidden" }}>
                <Swiper
                  modules={[SwiperPagination, Autoplay]}
                  pagination={{ clickable: true }}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                  }}
                  loop
                >
                  {dataHero.map((item) => (
                    <SwiperSlide key={item.id}>
                      <Box
                        sx={{
                          height: { xs: 300, sm: 350, md: 350 },
                          width: "100%",
                          position: "relative",
                          backgroundImage: `
                    linear-gradient(
                      rgba(0, 0, 0, 0.16),
                      rgba(0, 0, 0, 0.21)
                    ),
                    url(${item.image})
                  `,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      >
                        <Box
                          sx={{
                            position: "absolute",
                            top: "50%",
                            left: { xs: "50%", md: "30%" },
                            transform: "translate(-50%, -50%)",
                            width: { xs: "85%", sm: "70%", md: "50%" },
                          }}
                        >
                          <Typography
                            sx={{
                              color: "#fff",
                              fontSize: { xs: 12, md: 14 },
                              textTransform: "uppercase",
                              mb: 2,
                            }}
                          >
                            {item.title}
                          </Typography>

                          <Typography
                            variant="h4"
                            sx={{
                              color: "#fff",
                              fontWeight: 700,
                              fontSize: { xs: 22, md: 40 },
                            }}
                          >
                            Special Sale
                          </Typography>

                          <Typography
                            sx={{
                              color: "#fff",
                              mt: 2,
                              fontSize: { xs: 12, md: 14 },
                            }}
                          >
                            {item.description}
                          </Typography>

                          <Button
                            variant="contained"
                            sx={{ mt: 3 }}
                            size="small"
                          >
                            Shop Now
                          </Button>
                        </Box>
                      </Box>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </Card>
            </Grid>

            {/* RIGHT - CARDS */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                  },
                  height: { xs: "auto", md: 350 },
                }}
              >
                {cardData.map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      height: { xs: 180, sm: 200, md: "100%" },
                      width: "100%",
                      position: "relative",
                      borderRadius: 3,
                      overflow: "hidden",
                      backgroundImage: `
                linear-gradient(
                  rgba(0, 0, 0, 0.37),
                  rgba(0, 0, 0, 0.06)
                ),
                url(${item.image})
              `,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: { xs: "50%", md: "30%" },
                        transform: "translate(-50%, -50%)",
                        width: { xs: "80%", md: "50%" },
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: { xs: 10, md: 12 },
                          textTransform: "uppercase",
                          mb: 0.5,
                          color: "#fff",
                          fontWeight: "600",
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 2,
                          fontSize: { xs: 10, md: 12 },
                          color: "#fff",
                          fontWeight: 500,
                        }}
                      >
                        {item.description}
                      </Typography>

                      <Button variant="contained" size="small" sx={{ mt: 3 }}>
                        Shop Now
                      </Button>
                    </Box>
                  </Box>
                ))}
              </Box>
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
            // px: 2,
            p: { xs: 1, md: 2 },
            display: "flex",
            width: "100%",
            flexWrap: "wrap",
            gap: { xs: 2, md: 5 },
            justifyContent: { md: "space-between" },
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
        <Box
          sx={{
            // borderRadius: 3,
            // boxShadow: 3,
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
                lg: "repeat(4, 1fr)",
              },
              gap: 3,
            }}
          >
            {fakeData.map((data) => (
              <Box
                key={data.id}
                sx={{
                  display: "flex ",
                  alignItems: "center",
                  border: "1px solid #4444",
                  borderRadius: "10px",
                  p: "2px",
                }}
              >
                <Box
                  component="img"
                  src={data.image}
                  alt="photo"
                  sx={{
                    width: 80,
                    height: 60,
                    borderRadius: 2,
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
        </Box>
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
      <Box
        sx={{
          py: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Pagination count={10} color="primary" />
      </Box>
    </Box>
  );
};

const Footer = function (): React.JSX.Element {
  const theme = useTheme();
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 3,
        mt: "auto",
        borderTop: "1px solid #003153",
        display: "flex",
        background: "#003153",
        width:'100%'
      }}
    >
      <Box>
        <Typography
          sx={{ color: "#003153", fontSize: "20px", fontWeight: "bold" }}
        >
          DIGITAL
        </Typography>
      </Box>
    </Box>
  );
};
