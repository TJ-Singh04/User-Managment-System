import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserForm from "../Pages/UserForm";
import { UserContext } from "../Components/Context";
import Loader from "../Routes/Loader";

const EditUser = () => {
  let navigate =useNavigate()
  const val = useContext(UserContext);
  const { id } = useParams();
  const [user, setUser] = useState(null);
  let update= ()=>{
    val.updateUser();
    navigate(`/users/${user.id}`)
  }
  useEffect(() => {
    const loadUser = () => {
      const foundUser = val.users.find((element) => element.id == id);
      setUser(foundUser);
    };
    loadUser();
  }, [id, val.users]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-amber-100 px-4 py-8">
      <div className="w-full max-w-2xl bg-white p-6 sm:p-10 rounded-lg shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          Edit User
        </h2>

        {user ? (
          <UserForm initialData={user} onSubmit={update} />
        ) : (
          <div className="flex justify-center items-center h-48">
            <Loader />
          </div>
        )}
      </div>
    </div>
  );
};

export default EditUser;
