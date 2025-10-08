"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { supabase } from "@/app/supaBase";
import Link from "next/link";

interface LoginFormValues {
  email: string;
  password: string;
}

const schema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export default function LoginPage() {
  const [message, setMessage] = useState(
    "Please login or check your email confirmation."
  );

  useEffect(() => {
    const handleToken = async () => {
      const hash = window.location.hash;
      if (!hash) return;

      const params = new URLSearchParams(hash.slice(1));
      const access_token = params.get("access_token");
      const refresh_token = params.get("refresh_token");

      if (refresh_token) {
        try {
          await supabase.auth.setSession({
            access_token: access_token!,
            refresh_token: refresh_token,
          });
          setMessage("✅ Email confirmed! Please login below.");
        } catch (err) {
          console.error("Session set error:", err);
          setMessage("❌ Session error! Please login manually.");
        }
      }

      window.location.hash = "";
    };

    handleToken();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Login</h2>
        <p style={styles.message}>{message}</p>
        <LoginForm />
      </div>
    </div>
  );
}

function LoginForm() {
  const [serverMsg, setServerMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormValues>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    const { email, password } = data;
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setServerMsg("❌ " + error.message);
    } else {
      setServerMsg("✅ Login successful! Redirecting...");
      reset();
      setTimeout(() => {
        window.location.href = "/auth/dashboard";
      }, 1000);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
      <input
        type="email"
        placeholder="Email"
        {...register("email")}
        style={styles.input}
      />
      {errors.email && <p style={styles.error}>{errors.email.message}</p>}

      <input
        type="password"
        placeholder="Password"
        {...register("password")}
        style={styles.input}
      />
      {errors.password && <p style={styles.error}>{errors.password.message}</p>}

      <button type="submit" style={styles.button}>
        Login
      </button>

      {serverMsg && (
        <p style={serverMsg.startsWith("❌") ? styles.error : styles.success}>
          {serverMsg}
        </p>
      )}

      <p style={{ marginTop: 10, color: "black" }}>
        Don’t have an account?{" "}
        <Link href="/auth/register" style={{ color: "black" }}>
          Register
        </Link>
      </p>
    </form>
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
  message: {
    marginBottom: 20,
    fontSize: 14,
    color: "#555",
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
};
