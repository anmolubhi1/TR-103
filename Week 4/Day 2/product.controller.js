import Product from "../models/product.model.js";

const createProduct = async (req, res) => {
  try {
    const { name, quantity, category } = req.body;
    const product = await Product.create({
      name,
      quantity,
      category,
    });
    if (!product) {
      return res.status(500).json({ message: "Error in creating Product" });
    }
    return res.status(200).json({ message: "Product created successfulllt" });
  } catch (error) {
    console.log("Error in creating product", error.message);
  }
};

const readProduct = async (req, res) => {
  const { category } = req.body;
  const product = await Product.find({ category });
  if (!product) {
    return res.status(500).json({ message: "Error in reading Product" });
  }
  return res
    .status(200)
    .json({ message: "Product read successfully", data: product });
};

const updateProduct = async (req, res) => {
  try {
    const { name, quantity } = req.body;
    const updatedProduct = await Product.findOneAndUpdate(
      { name },
      { quantity: quantity },
    );
    if (!updatedProduct) {
      return res.status(500).json({ message: "product not updated" });
    }
    return res.status(200).json({ message: "product updated successfully" });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: "product not updated" });
  }
};

const deleteProduct = async (req,res) => {
  try {
    const {name} = req.body;
    const deletedUser = await Product.findOneAndDelete({name});
    if(!deletedUser){
      return res.status(500).json({message: "Deletion Unsuccessfull"})
    }
    return res.status(200).json({message: "Product Deleted SUccessfully"})
  } catch (error) {
    return res.status(500).json({message: "Deletion Unsuccessful"})
  }
}

export { createProduct, readProduct, updateProduct ,deleteProduct};
