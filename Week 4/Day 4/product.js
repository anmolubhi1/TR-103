
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/productDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Product Schema
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    quantity: Number
});

// Product Model
const Product = mongoose.model("Product", productSchema);

// 1. Add Product
app.post("/products", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.send(product);
});

// 2. Get All Products
app.get("/products", async (req, res) => {
    const products = await Product.find();
    res.send(products);
});

// 3. Get Single Product
app.get("/products/:id", async (req, res) => {
    const product = await Product.findById(req.params.id);
    res.send(product);
});

// 4. Update Product
app.put("/products/:id", async (req, res) => {
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.send(product);
});

// 5. Delete Product
app.delete("/products/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.send("Product Deleted Successfully");
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
