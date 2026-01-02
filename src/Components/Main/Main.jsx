import {
  Box,
  Button,
  Container,
  Dialog,
  IconButton,
  Rating,
  Stack,
  Typography,
  useTheme,
  Card,
  CardActions,
  CardContent,
  CardMedia,
} from "@mui/material";
import { useState } from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import { Close } from "@mui/icons-material";
import ProductDetails from "./ProductDetails";

import ImageOne from "../../Components/images/1.jpg";
import ImageTwo from "../../Components/images/2.jpg";
import ImageFour from "../../Components/images/1 (10).jpg";
import ImageSeven from "../../Components/images/1 (10).jpg";
import ImageEight from "../../Components/images/3 (2).jpg";
import ImageNine from "../../Components/images/bag.jpg";
import ImageTen from "../../Components/images/jacket.jpg";
import ImageEleven from "../../Components/images/lunt.jpg";
import ImageTwelve from "../../Components/images/ring.jpg";
import ImageThirteen from "../../Components/images/robe.jpg";
import ImageFourteen from "../../Components/images/tsh.jpg";
import ImageFifteen from "../../Components/images/watch.jpg";
import blanche from "../../Components/images/blanche.jpg";
import smgImage from "../../Components/images/smg.jpg";
import pokImage from "../../Components/images/pok.jpg";
import zefImage from "../../Components/images/zef.jpg";
import zezeze from "../../Components/images/zezeze.jpg";
import mine from "../../Components/images/mine.jpg";
import naza from "../../Components/images/naza.jpg";
import oklm from "../../Components/images/oklm.jpg";
import grey from "../../Components/images/grey.jpg";
import aigle from "../../Components/images/aigle.jpg";

const Main = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [myDate, setmyDate] = useState("all");

  const handleAlignment = (event, newValue) => {
    setmyDate(newValue);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const products = [
    {
      image: ImageOne,
      title: "Women's Elegant Cotton Robe",
      price: 35,
      category: "women",
      desc: "This luxurious women's robe is crafted from premium 100% cotton fabric, ensuring unparalleled softness and breathability. Featuring a classic design with a belt tie for adjustable fit, it's perfect for lounging at home or as a stylish addition to your wardrobe. The robe's lightweight yet durable construction makes it ideal for year-round use.",
    },
    {
      image: ImageTwo,
      title: "Men's Classic Leather Jacket",
      price: 30,
      category: "men",
      desc: "Designed for the modern man, this men's jacket combines timeless style with superior functionality. Made from high-quality faux leather, it offers a sleek, polished look that's both durable and easy to maintain. With multiple pockets for practicality and a tailored fit, this jacket is suitable for casual outings or semi-formal occasions.",
    },
    {
      image: ImageFour,
      title: "Unisex Orange & Black Jacket",
      price: 32,
      category: "unisex",
      desc: "Elevate your outerwear collection with this striking unisex jacket featuring a bold orange and black color scheme. Constructed from water-resistant fabric, it provides excellent protection against light rain and wind. The jacket's ergonomic design includes adjustable cuffs and a hood for added versatility, while its lightweight padding offers warmth without bulk.",
    },
    {
      image: grey,
      title: "Men's Grey Wool Jacket",
      price: 36,
      category: "men",
      desc: "This sophisticated men's grey jacket is tailored from premium wool blend material, delivering exceptional warmth and a refined appearance. Perfect for professional settings or upscale casual events, it features a structured silhouette with subtle detailing. The jacket's breathable lining ensures comfort during extended wear.",
    },
    {
      image: ImageEight,
      title: "Women's Yellow Silk Robe",
      price: 38,
      category: "women",
      desc: "Indulge in the opulence of this women's yellow silk robe, meticulously crafted from pure silk for a smooth, luxurious feel. Its vibrant hue adds a cheerful pop of color to your morning routine, while the robe's flowing design and satin trim provide a sense of indulgence. Lightweight and hypoallergenic, it's gentle on sensitive skin.",
    },
    {
      image: ImageNine,
      title: "Leather Crossbody Bag",
      price: 55,
      category: "unisex",
      desc: "Crafted from genuine leather, this crossbody bag offers a perfect blend of style and practicality for everyday use. Featuring multiple compartments including a zippered main pocket and interior slots, it keeps your essentials organized and secure. The adjustable strap allows for comfortable wear across the body.",
    },
    {
      image: ImageTen,
      title: "Women's Insulated Winter Jacket",
      price: 75,
      category: "women",
      desc: "Stay warm and stylish during the coldest months with this women's insulated jacket, filled with premium down alternative for lightweight yet effective insulation. The jacket's sleek silhouette and water-repellent outer shell make it suitable for urban winters, while thoughtful details like a detachable hood enhance functionality.",
    },
    {
      image: ImageEleven,
      title: "Designer Sunglasses",
      price: 20,
      category: "unisex",
      desc: "These designer sunglasses combine cutting-edge UV protection with contemporary fashion-forward design. Featuring polarized lenses that reduce glare and enhance visual clarity, they're perfect for outdoor activities or daily wear. The lightweight frame, crafted from durable acetate, ensures all-day comfort without slipping.",
    },
    {
      image: ImageTwelve,
      title: "Sterling Silver Ring",
      price: 50,
      category: "unisex",
      desc: "Adorn your fingers with this exquisite sterling silver ring, featuring intricate detailing and a timeless design. Crafted from high-quality 925 sterling silver, it offers durability and a lustrous finish. The ring's adjustable band ensures a comfortable fit for various finger sizes, while its minimalist aesthetic allows for versatile styling.",
    },
    {
      image: ImageThirteen,
      title: "Men's Terry Cloth Robe",
      price: 60,
      category: "men",
      desc: "Wrap yourself in comfort with this men's terry cloth robe, made from ultra-soft, absorbent cotton for post-shower luxury. Its plush texture and generous length provide ample coverage and warmth. Featuring a convenient belt tie and deep pockets, the robe's classic design transcends trends.",
    },
    {
      image: ImageFourteen,
      title: "Men's Cotton T-Shirt",
      price: 33,
      category: "men",
      desc: "This men's cotton t-shirt is a wardrobe staple, knitted from 100% ring-spun cotton for exceptional softness and breathability. Its classic crew neck and short-sleeve design offer a versatile fit. The t-shirt's reinforced seams ensure longevity, while its pre-shrunk fabric maintains shape after multiple washes.",
    },
    {
      image: ImageFifteen,
      title: "Automatic Stainless Steel Watch",
      price: 120,
      category: "unisex",
      desc: "Elevate your wrist with this automatic stainless steel watch, featuring a precision Japanese movement for reliable timekeeping. The watch's sleek case and bracelet are crafted from durable stainless steel. With a clear dial and luminous markers, it's designed for everyday wear and special occasions alike.",
    },
    {
      image: blanche,
      title: "Women's White Cotton Shirt",
      price: 42,
      category: "women",
      desc: "This women's white cotton shirt embodies classic sophistication, tailored from premium Egyptian cotton for a crisp, polished look. Its button-down design with a collar and long sleeves makes it suitable for office wear or casual events. Featuring a relaxed fit, the shirt's breathable fabric ensures comfort throughout the day.",
    },
    {
      image: smgImage,
      title: "Men's Grey Athletic T-Shirt",
      price: 80,
      category: "men",
      desc: "Engineered for performance, this men's grey athletic t-shirt is made from moisture-wicking fabric that keeps you cool and dry during intense workouts. Its slim-fit design with raglan sleeves allows for unrestricted movement, while the reinforced stitching ensures durability. Featuring UV protection and anti-odor technology.",
    },
    {
      image: pokImage,
      title: "Unisex Graphic Hoodie",
      price: 50,
      category: "unisex",
      desc: "Stay cozy and stylish with this unisex graphic hoodie, crafted from soft fleece material for ultimate warmth and comfort. The hoodie's relaxed fit and kangaroo pocket add to its laid-back appeal, while the bold graphic print makes a statement. Made from durable, machine-washable fabric, it's perfect for layering or standalone wear.",
    },
    {
      image: zefImage,
      title: "Men's Brown Leather Wallet",
      price: 95,
      category: "men",
      desc: "This men's brown leather wallet is a testament to craftsmanship, handcrafted from full-grain leather that develops a rich patina over time. Featuring multiple card slots, a billfold, and a coin pocket, it organizes your essentials with style. The wallet's compact size fits easily into pockets.",
    },

    {
      image: oklm,
      title: "Women's Printed T-Shirt",
      price: 40,
      category: "women",
      desc: "Express your unique style with this women's printed t-shirt, made from soft, breathable cotton blend for all-day comfort. The vibrant, artistic print adds a playful touch to your outfit, while the t-shirt's fitted silhouette flatters the figure. Featuring a crew neck and short sleeves, it's versatile for casual wear.",
    },
    {
      image: naza,
      title: "Men's Lightweight Summer Tee",
      price: 28,
      category: "men",
      desc: "Beat the heat in style with this men's lightweight summer tee, constructed from airy, moisture-absorbent fabric for optimal comfort in warm climates. Its short-sleeve design and relaxed fit make it ideal for beach days or casual outings. The tee's quick-drying properties ensure it's practical for outdoor activities.",
    },
    {
      image: mine,
      title: "Men's Denim Jacket",
      price: 85,
      category: "men",
      desc: "This men's denim jacket is a timeless classic, crafted from premium cotton denim for durability and authentic style. Featuring a button-front closure, multiple pockets, and a tailored fit, it adds an edgy layer to any outfit. The jacket's distressed finish gives it a lived-in look, while its versatile design works for casual or semi-formal occasions.",
    },
    {
      image: zezeze,
      title: "Men's Performance Sports T-Shirt",
      price: 90,
      category: "men",
      desc: "Designed for athletes, this men's performance sports t-shirt utilizes advanced moisture-wicking technology to keep you dry during high-intensity workouts. Its ergonomic fit and flatlock seams prevent chafing, ensuring comfort during long sessions. Featuring breathable panels and anti-odor treatment, it's perfect for running, cycling, or team sports.",
    },
    {
      image: aigle,
      title: "Unisex Aigle Summer T-Shirt",
      price: 45,
      category: "unisex",
      desc: "Embrace the spirit of adventure with this unisex Aigle summer t-shirt, inspired by the iconic French outdoor brand. Crafted from lightweight, breathable cotton, it offers superior comfort in warm weather. The distinctive Aigle design adds a touch of heritage and style, making it perfect for casual outings or outdoor explorations. Its relaxed fit and quick-drying fabric ensure versatility for everyday wear.",
    },
  ];

  const filteredProducts = products.filter((product) => {
    if (myDate === "all") return true;
    if (myDate === "men")
      return product.category === "men" || product.category === "unisex";
    if (myDate === "women")
      return product.category === "women" || product.category === "unisex";
    return false;
  });

  return (
    <Container sx={{ py: 9 }}>
      <Stack
        direction={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexWrap={"wrap"}
        gap={3}
      >
        <Box>
          <Typography variant="h6">Selected Products</Typography>
          <Typography fontWeight={300} variant="body1">
            All our new arrivals in an exclusive brand selection
          </Typography>
        </Box>

        <ToggleButtonGroup
          color="error"
          value={myDate}
          exclusive
          onChange={handleAlignment}
          aria-label="text alignment"
          sx={{
            ".Mui-selected": {
              border: "1px solid rgba(233, 69, 96, 0.5) !important",
              color: "#e94560",
              backgroundColor: "initial",
            },
          }}
        >
          <ToggleButton
            sx={{ color: theme.palette.text.primary }}
            value="all"
            aria-label="all products"
          >
            All Products
          </ToggleButton>
          <ToggleButton
            sx={{ mx: "16px !important", color: theme.palette.text.primary }}
            value="men"
            aria-label="men category"
          >
            MEN category
          </ToggleButton>
          <ToggleButton
            sx={{ color: theme.palette.text.primary }}
            value="women"
            aria-label="women category"
          >
            Women category
          </ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      <Stack
        direction={"row"}
        flexWrap={"wrap"}
        justifyContent={"space-between"}
      >
        {filteredProducts.map((product, index) => (
          <Card
            key={index}
            sx={{
              maxWidth: 333,
              mt: 6,
              ":hover .MuiCardMedia-root": {
                rotate: "1deg",
                scale: "1.1",
                transition: "0.35s",
              },
            }}
          >
            <CardMedia
              sx={{ height: 277 }}
              image={product.image}
              title={product.title}
            />

            <CardContent>
              <Stack
                direction={"row"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <Typography gutterBottom variant="h6" component="div">
                  {product.title}
                </Typography>
                <Typography variant="subtitle1" component="p">
                  {product.price}$
                </Typography>
              </Stack>

              <Typography variant="body2" color="text.secondary">
                {product.desc}
              </Typography>
            </CardContent>

            <CardActions sx={{ justifyContent: "space-between" }}>
              <Button
                onClick={handleClickOpen}
                sx={{ textTransform: "capitalize" }}
                size="large"
              >
                <AddShoppingCartOutlinedIcon sx={{ mr: 1 }} fontSize="small" />
                add to cart
              </Button>
              <Rating precision={0.1} name="read-only" value={4.5} readOnly />
            </CardActions>
          </Card>
        ))}
      </Stack>

      <Dialog
        sx={{ ".MuiPaper-root": { minWidth: { xs: "100%", md: 800 } } }}
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <IconButton
          sx={{
            ":hover": { color: "red", rotate: "180deg", transition: "0.3s" },
            position: "absolute",
            top: 0,
            right: 10,
          }}
          onClick={handleClose}
        >
          <Close />
        </IconButton>

        <ProductDetails />
      </Dialog>
    </Container>
  );
};

export default Main;