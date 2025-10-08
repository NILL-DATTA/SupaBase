"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/supaBase";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

interface FormValues {
  name: string;
  address: string;
  email: string;
  price: number;
  password: string;
}

const schema = Yup.object().shape({
  name: Yup.string().required("Your Name is required"),
  address: Yup.string().required("Your address is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  price: Yup.number()
    .typeError("Price must be a number")
    .required("Price is required")
    .positive("Price must be positive")
    .integer("Price must be an integer"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/\d/, "Must contain at least one number")
    .matches(/[@$!%*?&]/, "Must contain at least one special character"),
});

export default function SignupPage() {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
  });

  const handleSignup = async (data: FormValues) => {
    const { name, email, password, address, price } = data;

    const { error } = await supabase.auth.signUp({
      email,
      password,
      name,
      address,
      price,
    });

    if (error) setMessage("❌ " + error.message);
    else {
      setMessage(
        "✅ Signup successful! Please check your email to confirm before login."
      );
      reset();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Signup</h2>
        <form onSubmit={handleSubmit(handleSignup)} style={styles.form}>
          <input
            type="text"
            placeholder="Enter Your Name"
            {...register("name")}
            style={styles.input}
          />
          {errors.name && <p style={styles.error}>{errors.name.message}</p>}

          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            style={styles.input}
          />
          {errors.email && <p style={styles.error}>{errors.email.message}</p>}

          <input
            type="text"
            placeholder="Address"
            {...register("address")}
            style={styles.input}
          />
          {errors.address && (
            <p style={styles.error}>{errors.address.message}</p>
          )}

          <input
            type="number"
            placeholder="Price"
            {...register("price")}
            style={styles.input}
          />
          {errors.price && <p style={styles.error}>{errors.price.message}</p>}

          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            style={styles.input}
          />
          {errors.password && (
            <p style={styles.error}>{errors.password.message}</p>
          )}

          <button type="submit" style={styles.button}>
            Signup
          </button>
        </form>

        {message && (
          <p style={message.startsWith("❌") ? styles.error : styles.success}>
            {message}
          </p>
        )}

        <p style={{ marginTop: 10 }}>
          Already have an account?{" "}
          <Link href="/" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    backgroundColor: "white",
    padding: 40,
    borderRadius: 12,
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    width: 360,
    textAlign: "center" as const,
  },
  heading: {
    marginBottom: 20,
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 15,
  },
  input: {
    padding: "12px 10px",
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: 14,
  },
  button: {
    padding: "12px",
    borderRadius: 6,
    border: "none",
    backgroundColor: "#667eea",
    color: "white",
    fontSize: 16,
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: 13,
    marginTop: 10,
  },
  success: {
    color: "green",
    fontSize: 13,
    marginTop: 10,
  },
  link: {
    color: "#667eea",
    textDecoration: "underline",
    cursor: "pointer",
  },
};
