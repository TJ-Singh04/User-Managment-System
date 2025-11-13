import React, { useState, useEffect } from "react";

const UserForm = ({ initialData = {}, onSubmit }) => {
  const [Address, setAddress] = useState({
    street: "",
    suite: "",
    zipcode: "",
    city: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: Address,
  });

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddressChange = (e) => {
    const updatedAddress = { ...Address, [e.target.name]: e.target.value };
    setAddress(updatedAddress);
    setFormData({ ...formData, address: updatedAddress });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md flex flex-col gap-4"
    >
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
        {initialData?.id ? "Edit User" : "Add User"}
      </h2>

      {/* Basic Info */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
      </div>

      <input
        name="phone"
        placeholder="Phone Number"
        type="tel"
        value={formData.phone}
        onChange={handleChange}
        className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />

      {/* Address Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          name="street"
          placeholder="Street"
          value={Address.street}
          onChange={handleAddressChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          name="suite"
          placeholder="Suite"
          value={Address.suite}
          onChange={handleAddressChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          name="city"
          placeholder="City"
          value={Address.city}
          onChange={handleAddressChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          name="zipcode"
          placeholder="Zip Code"
          value={Address.zipcode}
          onChange={handleAddressChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-blue-500 text-white font-medium py-2 px-6 rounded hover:bg-blue-600 transition-all duration-200 self-center mt-3"
      >
        Save
      </button>
    </form>
  );
};

export default UserForm;
