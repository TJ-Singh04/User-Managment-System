import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../Api/axios";
import UserForm from "../Pages/UserForm";
import { UserContext } from "../Components/Context";

const CreateUser = () => {
  const val = useContext(UserContext);
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    try {
      val.addUser(data); // add user in context
      navigate("/"); // redirect to home
    } catch {
      alert("Failed to create user.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-amber-100 px-4 py-8">
      <div className="w-full max-w-2xl bg-white p-6 sm:p-10 rounded-lg shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          Create New User
        </h2>

        {/* User Form */}
        <UserForm initialData={false} onSubmit={handleCreate} />
      </div>
    </div>
  );
};

export default CreateUser;
