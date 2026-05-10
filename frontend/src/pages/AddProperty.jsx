import { useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function AddProperty() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    type: "",
    allowedFor: "",
    city: "",
    area: "",
    phone: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/listings",
        {
          title: formData.title,
          description: formData.description,
          price: formData.price,
          type: formData.type,
          allowedFor: formData.allowedFor,
          city: formData.city,
          area: formData.area,
          phone: formData.phone,
          images: [formData.image],
        },
        {
          headers: {
            authorization: token,
          },
        }
      );

      alert("Property Added Successfully");

      setFormData({
        title: "",
        description: "",
        price: "",
        type: "",
        allowedFor: "",
        city: "",
        area: "",
        phone: "",
        image: "",
      });
    } catch (error) {
      console.log(error);

      alert("Error adding property");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h1 className="text-4xl font-bold mb-8 text-center">
            Add Property
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input
              type="text"
              name="title"
              placeholder="Property Title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              rows="4"
              required
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            >
              <option value="">
                Select Property Type
              </option>

              <option value="1BHK">1BHK</option>

              <option value="2BHK">2BHK</option>

              <option value="3BHK">3BHK</option>
            </select>

            <select
              name="allowedFor"
              value={formData.allowedFor}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            >
              <option value="">
                Allowed For
              </option>

              <option value="Family">
                Family
              </option>

              <option value="Bachelors">
                Bachelors
              </option>

              <option value="Both">
                Both
              </option>
            </select>

            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <input
              type="text"
              name="area"
              placeholder="Area"
              value={formData.area}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700"
            >
              Add Property
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProperty;