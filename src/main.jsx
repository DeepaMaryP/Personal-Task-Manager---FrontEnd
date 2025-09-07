import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'


import LayOutPage from './pages/LayOutPage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import LogIn from './pages/LogIn.jsx'
import './index.css'

import ProtectedRoute from './components/ProtectedRoute.jsx'
import ManageTaskPage from './pages/admin/ManageTaskPage.jsx'
import AddTaskPage from './pages/admin/AddTaskPage.jsx'
import RegistrationPage from './pages/admin/RegistrationPage.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <LayOutPage />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <LogIn />
      },
      {
        path: "/login",
        element: <LogIn />
      },
       {
        path: "/register",
        element: <RegistrationPage />
      },
      {
        element: <ProtectedRoute />,   // wrapper
        children: [
          { path: "/admin/task", element: <ManageTaskPage /> },
          { path: "/admin/addtask", element: <AddTaskPage /> },
          { path: "/admin/addtask/:id", element: <AddTaskPage /> },
        ]
      }
    ]
  }
])

 createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Provider store={store}>
       <RouterProvider router={router} />
     </Provider>
   </StrictMode>,
 )