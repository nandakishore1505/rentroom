const Listing = require("../models/Listing");

const createListing = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      type,
      allowedFor,
      city,
      area,
      phone,
      images,
    } = req.body;

    const listing = await Listing.create({
      title,
      description,
      price,
      type,
      allowedFor,
      city,
      area,
      phone,
      images,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Listing Created Successfully",
      listing,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getListings = async (req, res) => {
  try {
    const listings = await Listing.find().sort({ createdAt: -1 });

    res.status(200).json(listings);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getSingleListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    res.status(200).json(listing);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    if (listing.createdBy.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json({
      message: "Listing Updated Successfully",
      updatedListing,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    if (listing.createdBy.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await listing.deleteOne();

    res.status(200).json({
      message: "Listing Deleted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createListing,
  getListings,
  getSingleListing,
  updateListing,
  deleteListing,
};