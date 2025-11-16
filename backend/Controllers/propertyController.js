import Property from "../Model/propertyModel.js";

// Get all available properties
const getProperties = async (req, res) => {
  try {
    const properties = await Property.find(
      {},
      "apartmentName location price description images video createdAt"
    );
    // Only selecting fields we want for the listing
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Create Property
const createProperty = async (req, res) => {
  try {
    const { apartmentName, location, price, description, images, video } =
      req.body;

    // owner comes from protect middleware (req.userId)
    const property = await Property.create({
      apartmentName,
      location,
      price,
      description,
      images,
      video,
      owner: req.userId,
    });

    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export { createProperty, getProperties };
