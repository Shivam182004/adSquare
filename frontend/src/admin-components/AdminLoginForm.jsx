import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Loader2 } from "lucide-react";
import {  toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SuccessToast } from '../components/SuccessToast';
import { ErrorToast } from '../components/ErrorToast'

const API_URL = import.meta.env.VITE_API_URL;

export const AdminLoginForm = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/v1/admin/admin-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Login failed. Please check your credentials.');
      }

      const result = await response.json();
      toast(<SuccessToast message="Logged in!" />, {
        hideProgressBar: true,
        closeOnClick: true,
        closeButton: false,
        style: {
          background: 'transparent',
          boxShadow: 'none',
          padding: 0,
        },
      });

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error) {
      toast(<ErrorToast message={"Login failed. Please Try Again!"} />, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        transition: Slide,
      });
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 rounded-lg shadow-lg w-full max-w-md p-8 border border-gray-700">
        <h2 className="text-3xl font-semibold text-blue-400 text-center mb-6">Admin Login</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className='relative flex flex-col'>
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Invalid email address',
                },
              })}
              type="email"
              placeholder="Email"
              className={`w-full px-10 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 
                bg-gray-700 text-white placeholder-gray-400 border-gray-600
                ${errors.email ? 'border-red-500' : 'border-gray-600'}`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div className='relative flex flex-col'>
            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              type="password"
              placeholder="* * * * *"
              className={`w-full px-10 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 
                bg-gray-700 text-white placeholder-gray-400 border-gray-600
                ${errors.password ? 'border-red-500' : 'border-gray-600'}`}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-600 text-white py-3 rounded-md text-lg font-semibold hover:bg-blue-700 
              transition flex items-center justify-center 
              ${loading ? 'cursor-not-allowed opacity-75' : ''}`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin h-5 w-5 mr-2" />
                Logging in...
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

