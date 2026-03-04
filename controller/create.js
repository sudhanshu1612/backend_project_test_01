const Info = require("../model/info");

exports.newModel = async (req, res) => {
  try {
    // Safety check
    if (!req.body) {
      return res.status(400).json({ message: "Request body is missing" });
    }

    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    console.log("Received data:", name, email);

    const response = await Info.create({ name, email });

    res.status(201).json({
      message: "Data received successfully",
      data: response
    });

  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};