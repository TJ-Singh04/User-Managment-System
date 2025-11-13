import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../Routes/Loader";
import { UserContext } from "../Components/Context";

const Home = () => {
  let val = useContext(UserContext);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");
  if (val.loading) return (
      <div className="flex items-center justify-center">
        <Loader />
      </div>
    );
  if (val.error) return <p className="text-red-500">{val.error}</p>;
    console.log(val.users); 
    
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">All Users</h1>
      </div>
      <div className="grid gap-6 
                      grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
                      p-4 bg-amber-100 rounded-lg shadow-inner">
        {val.users.map((u) => (
          <div
            key={u.id}
            className="flex flex-col border p-5 m-5 bg-white shadow rounded cursor-pointer"
          >
            <Link to={`users/${u.id}`}>
              <p>
                <b>Name:</b> {u.name}
              </p>
              <p>
                <b>Email:</b>
                {u.email}
              </p>
              <p>
                <b>Phone:</b> {u.phone}
              </p>
              
            </Link>
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default Home;
