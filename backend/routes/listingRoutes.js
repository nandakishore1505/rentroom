const express = require("express");

const {
  createListing,
  getListings,
  getSingleListing,
  updateListing,
  deleteListing,
} = require("../controllers/listingController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createListing);

router.get("/", getListings);

router.get("/:id", getSingleListing);

router.put("/:id", protect, updateListing);

router.delete("/:id", protect, deleteListing);

module.exports = router;