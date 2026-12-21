import express from "express";

const app = express();
const port = 3000;

const recipes = [
  { id: "0001", name: "Chicken Taco", price: 2.99, protein: "Chicken (Grilled)", salsa: "Tomato Salsa (Medium)", toppings: ["Lettuce", "Cheese", "Sour Cream"] },
  { id: "0002", name: "Beef Taco", price: 3.49, protein: "Beef (Seasoned)", salsa: "Salsa Verde (Hot)", toppings: ["Onions", "Cilantro", "Lime"] },
  { id: "0003", name: "Fish Taco", price: 4.99, protein: "Fish (Crispy)", salsa: "Chipotle Mayo (Mild)", toppings: ["Cabbage", "Avocado", "Radish"] },
];

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs", { recipe: null, recipes });
});

app.post("/recipe", (req, res) => {
  const selected = recipes.find((r) => r.id === req.body.choice) || null;
  res.render("index.ejs", { recipe: selected, recipes });
});

app.listen(port, () => console.log(`5.2-JSON running on http://localhost:${port}`));
