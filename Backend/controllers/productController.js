const Product = require("../models/Product");

// ADD or UPDATE product
exports.addProduct = async (req, res) => {
    const { name, price, quantity } = req.body;

    let product = await Product.findOne({ name });

    if (product) {
        // product exists → update quantity
        product.quantity += Number(quantity);
        product.price = price;
        await product.save();

        return res.json({ message: "Product quantity updated" });
    }

    // new product
    const newProduct = new Product({ name, price, quantity });
    await newProduct.save();

    res.json({ message: "Product added" });
};


// UPDATE product
exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    const { price, quantity } = req.body;

    await Product.findByIdAndUpdate(id, {
        price,
        quantity
    });

    res.json({ message: "Product updated" });
};

// DELETE product
exports.deleteProduct = async (req, res) => {
    const { id } = req.params;

    await Product.findByIdAndDelete(id);

    res.json({ message: "Product deleted" });
};

exports.getProducts = async (req, res) => {
    const products = await Product.find();
    res.json(products);
};
