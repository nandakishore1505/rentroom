import { useEffect, useState } from "react";

import API from "../api/axios";

import Navbar from "../components/Navbar";
import ListingCard from "../components/ListingCard";

function Home() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const res = await API.get("/listings");

      setListings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Find Your Perfect Rental Room
        </h1>

        {listings.length === 0 ? (
          <p className="text-center text-xl">
            No Listings Available
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
              <ListingCard
  key={listing._id}
  listing={listing}
  showActions={
    listing.createdBy ===
    JSON.parse(
      localStorage.getItem("user")
    )?.id
  }
/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;