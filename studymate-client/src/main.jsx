import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Root/Root.jsx';
import Home from './Home/Home.jsx';
import FindPartner from './FindPartner/FindPartner.jsx';
import Login from './pages/Login.jsx';
import Registration from './pages/Registration.jsx';
import AuthProvider from './Provider/AuthProvider.jsx';
import AuthLayout from './AuthLayout/AuthLayout.jsx';
import PrivateRoute from './Provider/PrivateRoute.jsx';
import PartnarProfile from './PartnerProfile/PartnerProfile.jsx';
import Connection from './Connection/Connection.jsx';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useParams } from 'react-router';
import ShowDetails from './assets/ShowDetails/ShowDetails.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
      {
        index:true,
        path:"/",
        loader:() =>fetch ('https://studymate-api-server-gamma.vercel.app/models'),
        element:<PrivateRoute><Home></Home></PrivateRoute>
      },
      {
        path:'/FindPartner',
        loader:() =>fetch ('https://studymate-api-server-gamma.vercel.app/models'),
        element:<PrivateRoute><FindPartner></FindPartner></PrivateRoute>
      },
      {
       path:'/auth',
       element:<AuthLayout></AuthLayout>,

       children:[
        {
         path:'/auth/Login',
         element:<Login></Login>

        },
        {
          path:'/auth/Registration',
          element:<Registration></Registration>,
        }
       ]
  

      },
      {
        path:'/PartnerProfile',
        element:<PrivateRoute><PartnarProfile></PartnarProfile></PrivateRoute>
      },
      {
        path:'/Connection',
        element:<PrivateRoute><Connection></Connection></PrivateRoute>
      },
      {
        path:"/ShowDetails/:_id",
        loader:() =>fetch ('https://studymate-api-server-gamma.vercel.app/models'),
        element:<ShowDetails></ShowDetails>
      }
      
    ]
    
  },
  
]);

createRoot(document.getElementById('root')).render(

  <StrictMode>
 <AuthProvider>
  <RouterProvider router={router}/ >
 
  </AuthProvider>
  </StrictMode>
 
    
 
)
