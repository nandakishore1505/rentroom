import { useEffect, useState } from "react";

import API from "../api/axios";

import Navbar from "../components/Navbar";

import ListingCard from "../components/ListingCard";

function MyListings() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const res = await API.get("/listings");

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const filteredListings = res.data.filter(
        (listing) =>
          listing.createdBy?.toString() ===
          user.id
      );

      setListings(filteredListings);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          My Listings
        </h1>

        {listings.length === 0 ? (
          <p className="text-center text-xl">
            No Listings Found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
              <ListingCard
  key={listing._id}
  listing={listing}
  showActions={true}
/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyListings;