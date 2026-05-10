import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function PropertyDetail() {
  const { id } = useParams();

  const [listing, setListing] = useState(null);

  useEffect(() => {
    fetchListing();
  }, []);

  const fetchListing = async () => {
    try {
      const res = await API.get(`/listings/${id}`);

      setListing(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!listing) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <img
          src={listing.images[0]}
          alt={listing.title}
          className="w-full h-96 object-cover rounded-lg"
        />

        <h1 className="text-4xl font-bold mt-4">
          {listing.title}
        </h1>

        <p className="text-xl text-gray-600 mt-2">
          {listing.city}, {listing.area}
        </p>

        <p className="text-2xl text-blue-600 font-bold mt-4">
          ₹ {listing.price}
        </p>

        <p className="mt-4">
          {listing.description}
        </p>

        <p className="mt-4 font-semibold">
          Type: {listing.type}
        </p>

        <p className="mt-2 font-semibold">
          Allowed For: {listing.allowedFor}
        </p>

        <p className="mt-2 font-semibold">
          Contact: {listing.phone}
        </p>
      </div>
    </div>
  );
}

export default PropertyDetail;