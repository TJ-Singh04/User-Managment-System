import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from './Layout';
import Home from '../Pages/Home';
import EditUser from '../Pages/EditUser';
import CreateUser from '../Pages/CreateUser';
import UserDetails from '../Pages/UserDetails';

let routes = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                path:"/edit/:id",
                element:<EditUser/>
            },
            {
                path:"/create",
                element:<CreateUser/>
            },
            {
                path:"/users/:id",
                element:<UserDetails/>
            }
        ]
    }
])

export default routes;
