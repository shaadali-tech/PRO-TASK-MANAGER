import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../contexts/AuthContext";

export const LoginForm = () => {
  const { login } = useAuth();

  const { register, handleSubmit, formState } = useForm();

  // Form Submit Function
  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);

      alert("Logged in successfully");
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("email", {
          required: "Email is required",
        })}
        placeholder="Email"
        type="email"
      />

      <input
        {...register("password", {
          required: "Password is required",
        })}
        placeholder="Password"
        type="password"
      />

      <button type="submit" disabled={formState.isSubmitting}>
        Login
      </button>
    </form>
  );
};
