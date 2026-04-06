import React from 'react'
import "./App.css"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import {Home} from './Pages/Home'
import {About} from './Pages/About'
import {Contact} from './Pages/Contact'
import {Country} from './Pages/Country'
import {ErrorPage} from './Pages/ErrorPage'
import {AppLayout} from './componets/Layout/AppLayout'
import { CountryDetails } from './componets/Layout/CountryDetails'

    

const router = createBrowserRouter([
    {
        path:"/",
        element:<AppLayout/>,
        errorElement:<ErrorPage/>,
        children:[
    {
        path: "/",
        element: <Home/>,
    },
    {
        path: "about",
        element:<About/>,

    },
    {
        path: 'contact',
        element: <Contact/>,
    },
    {
        path: "country",
        element: <Country/>,
    },
     {
        path: "country/:id",
        element: <CountryDetails/>,
    },

        ],
    },
    
   ]);
  
  
   const App = () => {
  return <RouterProvider   router={router}></RouterProvider>;
    };

export default App;