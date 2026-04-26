const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/quickcartz")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ SCHEMA
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  location: String,
  img: String,
  discount: String,
  restaurant: String,
  deliveryTime: String
});

const Product = mongoose.model("Product", productSchema);

// ✅ GET products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ✅ POST product (fixed version)
app.post("/products", async (req, res) => {
  try {
    const { name, price, location, img, discount, restaurant, deliveryTime } = req.body;

    // Required fields
    if (!name || !price || !restaurant || !deliveryTime) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newProduct = new Product({
      name,
      price,
      location: location || "Guntur",
      img: img || "",
      discount: discount || "",
      restaurant,
      deliveryTime
    });

    await newProduct.save();
    res.json(newProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ SEED route: reset DB + add all products
app.get("/seed", async (req, res) => {
  try {
    // Clear old data
    await Product.deleteMany({});

    const products = [
      {
        name: "Cheeseburger",
        price: 250,
        location: "Guntur",
        img: "https://png.pngtree.com/png-clipart/20250418/original/pngtree-close-up-of-burger-png-image_20796497.png",
        discount: "10% OFF",
        restaurant: "KFC",
        deliveryTime: "25 mins"
      },
      {
        name: "Veggie Burger",
        price: 150,
        location: "Guntur",
        img: "https://png.pngtree.com/png-vector/20250331/ourmid/pngtree-delicious-burger-image-burgur-fast-food-junk-png-image_15916947.png",
        discount: "5% OFF",
        restaurant: "Local Kitchen",
        deliveryTime: "20 mins"
      },
      {
        name: "KFC Chicken",
        price: 300,
        location: "Guntur",
        img: "https://i.pinimg.com/736x/84/9a/2d/849a2d6561194b8c9675371cac8bac4e.jpg",
        discount: "15% OFF",
        restaurant: "KFC",
        deliveryTime: "30 mins"
      },
      {
        name: "Pepperoni Pizza",
        price: 175,
        location: "Guntur",
        img: "https://pngimg.com/uploads/pizza/pizza_PNG7130.png",
        discount: "20% OFF",
        restaurant: "Domino's",
        deliveryTime: "30 mins"
      },
      {
        name: "Gyoza Dumplings",
        price: 150,
        location: "Guntur",
        img: "https://www.halfbakedharvest.com/wp-content/uploads/2020/01/Chinese-Mushroom-Dumplings-with-Sweet-Chili-Ginger-Sesame-Sauce-1.jpg",
        discount: "10% OFF",
        restaurant: "Asian Delight",
        deliveryTime: "25 mins"
      },
      {
        name: "Club Sandwich",
        price: 80,
        location: "Guntur",
        img: "https://img.freepik.com/free-photo/side-view-club-sandwich-with-salted-cucumbers-lemon-olives-round-white-plate_176474-3049.jpg",
        discount: "5% OFF",
        restaurant: "Cafe 99",
        deliveryTime: "15 mins"
      },
      {
        name: "Macaroni",
        price: 120,
        location: "Guntur",
        img: "https://vanitascorner.com/wp-content/uploads/2023/04/Masala-Macaroni-VC.jpg",
        discount: "8% OFF",
        restaurant: "Italiano",
        deliveryTime: "20 mins"
      },
      {
        name: "Tomatoes (1kg)",
        price: 40,
        location: "Guntur",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJE1nmUxtL9Pro_mAqQD4l-UKsbJjqSPapDg&s",
        discount: "5% OFF",
        restaurant: "Local Market",
        deliveryTime: "10 mins"
      },
      {
        name: "Onions (1kg)",
        price: 35,
        location: "Guntur",
        img: "https://www.shutterstock.com/image-photo/several-ripe-yellow-onions-sit-600w-2670512569.jpg",
        discount: "5% OFF",
        restaurant: "Local Market",
        deliveryTime: "10 mins"
      },
      {
        name: "Potatoes (1kg)",
        price: 30,
        location: "Guntur",
        img: "https://media.istockphoto.com/id/1732072412/photo/fresh-potatoes-on-wooden-table.jpg?s=612x612&w=0&k=20&c=CKcAGjpMeZBUOZ0xQQ9WLs044Y7CDuvlc7addTW3PrU=",
        discount: "5% OFF",
        restaurant: "Local Market",
        deliveryTime: "10 mins"
      },
      {
        name: "Milk (1L)",
        price: 55,
        location: "Guntur",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBLw8pHDmM2BH0OlzTNjOQL15dqcQO8n6Ypg&s",
        discount: "5% OFF",
        restaurant: "Dairy Fresh",
        deliveryTime: "15 mins"
      },
      {
        name: "Bread",
        price: 40,
        location: "Guntur",
        img: "https://www.acouplecooks.com/wp-content/uploads/2025/01/Homemade-Sandwich-Bread-0008.jpg",
        discount: "5% OFF",
        restaurant: "Baker's Hub",
        deliveryTime: "15 mins"
      },
      {
        name: "Eggs (12 pcs)",
        price: 90,
        location: "Guntur",
        img: "https://www.shutterstock.com/image-photo/fresh-chicken-eggs-dried-straw-260nw-2463212355.jpg",
        discount: "5% OFF",
        restaurant: "Farm Fresh",
        deliveryTime: "15 mins"
      },
      {
        name: "Cooking Oil (1L)",
        price: 150,
        location: "Guntur",
        img: "https://media.istockphoto.com/id/1206682746/photo/pouring-extra-virgin-olive-oil-in-a-glass-bowl.jpg?s=612x612&w=0&k=20&c=0b9ppVJN0BNyzpLodnhPV8MzNTGY7-9-kteOUIBPxq8=",
        discount: "8% OFF",
        restaurant: "Local Market",
        deliveryTime: "10 mins"
      },
      {
        name: "Rice (5kg)",
        price: 300,
        location: "Guntur",
        img: "https://media.istockphoto.com/id/519309790/photo/pile-of-raw-basmati-rice-with-a-spoon.jpg?s=612x612&w=0&k=20&c=A9A87HykypkOo5qLMQm6bZjBQn83NE1NHMppw8-6Tnc=",
        discount: "10% OFF",
        restaurant: "Grain House",
        deliveryTime: "20 mins"
      },
      {
        name: "Wheat Flour (5kg)",
        price: 250,
        location: "Guntur",
        img: "https://www.greendna.in/cdn/shop/files/emmer_wheat24_1024x.jpg?v=1747926695",
        discount: "10% OFF",
        restaurant: "Grain House",
        deliveryTime: "20 mins"
      },
      {
        name: "Sugar (1kg)",
        price: 45,
        location: "Guntur",
        img: "https://img.freepik.com/free-photo/world-diabetes-day-sugar-wooden-bowl-dark-surface_1150-26666.jpg?semt=ais_hybrid&w=740&q=80",
        discount: "5% OFF",
        restaurant: "Local Market",
        deliveryTime: "10 mins"
      },
      {
        name: "Chicken Biryani",
        price: 220,
        location: "Guntur",
        img: "https://madhurasrecipe.com/wp-content/uploads/2022/12/Chicken-Biryani-Featured.jpg",
        discount: "10% OFF",
        restaurant: "Biryani House",
        deliveryTime: "30 mins"
      },
      {
        name: "Paneer Butter Masala",
        price: 180,
        location: "Guntur",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6GMD_WH9sl6HjJ4CObB9Lim-51zBji9n5KA&s",
        discount: "10% OFF",
        restaurant: "Veggie Delight",
        deliveryTime: "25 mins"
      },
      {
        name: "French Fries",
        price: 70,
        location: "Guntur",
        img: "https://images.themodernproper.com/production/posts/2022/Homemade-French-Fries_8.jpg?w=960&h=960&q=82&fm=jpg&fit=crop&dm=1662474181&s=50bccc38a736ef0e0a6e261ad23378f4",
        discount: "5% OFF",
        restaurant: "Snack Shack",
        deliveryTime: "15 mins"
      },
      {
        name: "Dosa",
        price: 90,
        location: "Guntur",
        img: "https://myfoodstory.com/wp-content/uploads/2025/08/Dosa-Recipe-2.jpg",
        discount: "5% OFF",
        restaurant: "South Tadka",
        deliveryTime: "20 mins"
      },
      {
        name: "Idli",
        price: 50,
        location: "Guntur",
        img: "https://static.vecteezy.com/system/resources/thumbnails/050/436/438/small/south-indian-idli-hot-sambar-and-coconut-chutney-served-on-a-banana-leaf-traditional-style-photo.jpg",
        discount: "5% OFF",
        restaurant: "South Tadka",
        deliveryTime: "20 mins"
      },
      {
        name: "Chicken Pizza",
        price: 250,
        location: "Guntur",
        img: "https://static.toiimg.com/thumb/53339084.cms?imgsize=85489&width=800&height=800",
        discount: "10% OFF",
        restaurant: "Pizza Hub",
        deliveryTime: "30 mins"
      },
      {
        name: "Momos",
        price: 110,
        location: "Guntur",
        img: "https://www.mygingergarlickitchen.com/wp-content/uploads/2024/02/veg-momos-recipe-5.jpg",
        discount: "8% OFF",
        restaurant: "Momo Magic",
        deliveryTime: "20 mins"
      },
      {
        name: "Cold Coffee",
        price: 120,
        location: "Guntur",
        img: "https://jalojog.com/wp-content/uploads/2024/04/Cold_Coffee.jpg",
        discount: "5% OFF",
        restaurant: "Cafe 99",
        deliveryTime: "15 mins"
      },
      {
        name: "Fried Rice",
        price: 140,
        location: "Guntur",
        img: "https://www.tilda.com/en-nz/wp-content/uploads/sites/22/2021/05/chicken-fried-rice-low-res-2.png",
        discount: "8% OFF",
        restaurant: "Asian Delight",
        deliveryTime: "25 mins"
      },
      {
        name: "Chocolate Cake",
        price: 180,
        location: "Guntur",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwvHaIOV0b1awoY71O0a9KzCgrduE2VxfNEQ&s",
        discount: "10% OFF",
        restaurant: "Cake Corner",
        deliveryTime: "15 mins"
      }
    ];

    // Insert all products
    await Product.insertMany(products);

    res.send("✅ Database reset + all products added");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error while seeding DB");
  }
});

// ✅ Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});