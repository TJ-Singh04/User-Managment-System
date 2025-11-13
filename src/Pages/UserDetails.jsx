import React, { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchUser } from "../Api/axios";
import Loader from "../Routes/Loader";
import { UserContext } from "../Components/Context";

const UserDetail = () => {
  let val = useContext(UserContext);

  let navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState(false);
  console.log(id);

  useEffect(() => {
    const loadUser = () => {
      setUser(val.users.find((element) => element.id == id));
    };
    loadUser();
  }, [id]);
  console.log(user)
  if (!user)
    return (
      <div className="flex items-center justify-center">
        <Loader />
      </div>
    );
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        val.deleteUser(id);
        navigate("/");
      } catch {
        alert("Failed to delete user");
      }
    }
  };
  return (
    <div className="min-w-md max-w-md mx-auto flex flex-col gap-5 py-10 px-5 justify-center items-center border-2 rounded shadow">
      <div className="w-11/12 rounded  flex flex-col justify-evenly">
        <h1 className="font-bold text-3xl underline">User Details</h1>
        <article className="border p-4 rounded">
          <h2 className="text-2xl font-bold mb-2 text-center">{user.name}</h2>
          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>Phone:</b> {user.phone}
          </p>
          <p>
            <b>Address:</b> {user.address.street}
            {", "}
            {user.address.suite}
            {", "}
            {user.address.city}
            <br></br>
            {" Zip-Code - "}
            {user.address.zipcode}
          </p>
        </article>
      </div>
      <div className="w-11/12 flex justify-evenly">
        <Link to={`/edit/${user.id}`}>
          <button className="bg-green-300 py-2 px-6 border rounded shadow cursor-pointer">
            Edit
          </button>
        </Link>
        <button
          onClick={() => handleDelete(user.id)}
          className="bg-red-300 py-2 px-6 border rounded shadow cursor-pointer"
        >
          Delete
        </button>
      </div>
      <Link
        to="/"
        className="w-11/12 text-center py-2 px-2 border rounded cursor-pointer bg-amber-300 shadow"
      >
        ← Back to Home
      </Link>
    </div>
  );
};

export default UserDetail;
