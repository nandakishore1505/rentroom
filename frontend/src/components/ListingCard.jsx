import { Link } from "react-router-dom";

import API from "../api/axios";

function ListingCard({
  listing,
  showActions,
}) {
  const handleDelete = async () => {
    try {
      const token =
        localStorage.getItem("token");

      await API.delete(
        `/listings/${listing._id}`,
        {
          headers: {
            authorization: token,
          },
        }
      );

      alert("Listing Deleted");

      window.location.reload();
    } catch (error) {
      console.log(error);

      alert("Error deleting listing");
    }
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">
      <img
        src={listing.images[0]}
        alt={listing.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h2 className="text-2xl font-bold">
          {listing.title}
        </h2>

        <p className="text-gray-600 mt-2">
          {listing.city}, {listing.area}
        </p>

        <p className="text-blue-600 text-xl font-semibold mt-2">
          ₹ {listing.price}
        </p>

        <p className="mt-1">
          {listing.type}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          For: {listing.allowedFor}
        </p>

        <div className="flex gap-3 mt-4 flex-wrap">
          <Link
            to={`/property/${listing._id}`}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            View
          </Link>

          {showActions && (
            <>
              <Link
                to={`/edit-property/${listing._id}`}
                className="bg-green-600 text-white px-5 py-2 rounded-lg"
              >
                Edit
              </Link>

              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-5 py-2 rounded-lg"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ListingCard;