import './App.css'
import Signup from './pages/signup.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import {
  Login, AddDetails, AddFriend, DisplayFriends
} from "./imports.jsx";
import { LoginAdmin } from './pages/log_admin.jsx';
import { AddAdmin } from './pages/add_admin.jsx';
import { DeleteAdmin } from './pages/delete_admin.jsx';


function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <Signup />
    },
    {
      path: "/add_details",
      element: <AddDetails />
    },
    {
      path: "/login",
      element: <Login />
    },
    {
      path: '/add_friend',
      element: <AddFriend />
    },
    {
      path: '/get_friend',
      element: <DisplayFriends />
    },
    {
      path: '/log_admin',
      element: <LoginAdmin />
    },
    {
      path: '/add_admin',
      element: <AddAdmin />
    },
    {
      path: '/delete_admin',
      element: <DeleteAdmin />
    }
  ]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
