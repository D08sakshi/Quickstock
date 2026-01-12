const Product = require("../models/Product");
const Bill = require("../models/bill");

// CREATE BILL
exports.createBill = async (req, res) => {
  console.log("REQ BODY:", req.body);
  const { customerName, items } = req.body;

  let grandTotal = 0;
  const billItems = [];

  for (const item of items) {
    const product = await Product.findOne({ name: item.productName });

    if (!product) {
      return res.json({ message: `Product ${item.productName} not found` });
    }

    if (product.quantity < item.quantity) {
      return res.json({ message: `Insufficient stock for ${item.productName}` });
    }

    const total = product.price * item.quantity;
    grandTotal += total;

    product.quantity -= item.quantity;
    await product.save();

    billItems.push({
      productName: product.name,
      price: product.price,
      quantity: item.quantity,
      total
    });
  }

  const bill = new Bill({
    customerName,
    items: billItems,
    grandTotal
  });

  await bill.save();

  res.json({ message: "Bill generated successfully", bill });
};

// ✅ GET BILL HISTORY (THIS WAS MISSING)
exports.getBills = async (req, res) => {
  try {
    const { customerName } = req.query;

    if (!customerName) {
      return res.status(400).json({ message: "Customer name required" });
    }

    const bills = await Bill.find({ customerName })
      .sort({ createdAt: -1 });

    res.json(bills);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bills" });
  }
};

