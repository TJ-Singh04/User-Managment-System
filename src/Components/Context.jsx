import React, { createContext, useEffect, useState } from 'react'
import { createUser, fetchUsers ,removeUser,modifyUser} from '../Api/axios';

export const UserContext = createContext();
const Context = ({children}) => {
    const [users,setUsers] = useState({});
    const [error,setError] = useState("");
    const [loading,setLoading] = useState(true);
    useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await fetchUsers();
        console.log(res);
        setUsers(res.data);
      } catch {
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);
  const addUser = async (newUser) => {
    try {
      const res = await createUser(newUser);
      console.log(res)
      setUsers([...users, { ...newUser, id: res.data.id || Date.now() }]);
      alert("User Added Successfully")
    } catch {
      setError("Failed to add user");
    }
  };

  const updateUser = async (updatedUser) => {
    try {
      await modifyUser(updatedUser);
      setUsers(users.map((user) => (user.id === updatedUser.id ? updatedUser : user)));
    } catch {
      setError("Failed to update user");
    }
  };

  const deleteUser = async (id) => {
    try {
      let res = await removeUser(id);
      setUsers(users.filter((user) => user.id !== id));
      console.log(res);
      
    } catch {
      setError("Failed to delete user");
    }
  };
  return (
    <UserContext.Provider value={{users,loading,error,addUser,deleteUser,updateUser}}>{children}</UserContext.Provider>
  )
}

export default Context
