import React from 'react'
import {AdminLoginForm} from '../admin-components/AdminLoginForm.jsx';

export default function AdminLogin (){
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 sm:px-6 lg:px-8">
    <div className="w-full max-w-md">
      <AdminLoginForm />
    </div>
  </div>  
  )
}

