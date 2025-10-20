import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Roots from './Component/Roots';
import ErrorPage from './Component/Error_massege/ErrorPage';
import HomePage from './Component/HomePart/HomePage';
import DoctorDetails from './Component/HomePart/DoctorDetails';



const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
      {
        index:true,
        path:"/",
        Component: HomePage,
        loader:()=> fetch('public/doctors.json'),
      },
      {
        path :"/doctorDetails/:id",
        Component: DoctorDetails,
        loader:()=> fetch('public/doctors.json'),
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
