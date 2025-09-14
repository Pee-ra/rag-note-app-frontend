import React from 'react'
import Login from './assets/views/Login'
import SignUp from './assets/views/SignUp'
import NewNote from './assets/views/NewNote'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './Layouts/MainLayout'
import Home from './assets/views/Home'
import ViewNote from './assets/views/ViewNote'
import EditNote from './assets/views/EditNote'
import Register from './assets/views/Register'


const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/login', element: <Login /> },
      { path: '/signup', element: <SignUp /> },
      { path: '/newnote', element: <NewNote /> },
      { path: '/viewnote/:id', element: <ViewNote /> },
      { path: '/editnote/:id', element: <EditNote /> },
      { path: '/register', element: <Register /> },
      
      // หน้าหลักอาจใส่ element เองด้วย เช่น <Home />
    ],
  },
  // จัดการ 404 ชัดเจน
  {
    path: '*',
    element: (
      <div>
        <h1>404 - Page Not Found</h1>
      </div>
    ),
  },
])

function App() {
  return (
    <div className="bg-slate-100 min-h-screen">
      <RouterProvider router={router} />
    </div>
  )
}

export default App
