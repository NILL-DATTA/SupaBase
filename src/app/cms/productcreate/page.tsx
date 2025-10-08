"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { supabase } from "@/app/supaBase";

interface FormValues {
  name: string;
  price: string;
  description: string;
}

// Yup schema
const schema = Yup.object().shape({
  name: Yup.string().required("Product name is required"),
  price: Yup.number()
    .typeError("Price must be a number")
    .positive("Price must be positive")
    .required("Price is required"),
  description: Yup.string().required("Description is required"),
});

export default function CreateProduct() {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      alert("👉 Please login first");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("products").insert([
      {
        name: data.name,
        price: parseFloat(data.price),
        description: data.description,
        user_id: user.id,
      },
    ]);

    setLoading(false);

    if (error) {
      alert("❌ Product not created: " + error.message);
    } else {
      alert("✅ Product created successfully!");
      reset();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Create Product</h2>
        <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
          <input
            type="text"
            placeholder="Enter Product Name"
            {...register("name")}
            style={styles.input}
          />
          {errors.name && <p style={styles.error}>{errors.name.message}</p>}

          <input
            type="text"
            placeholder="Enter Price"
            {...register("price")}
            style={styles.input}
          />
          {errors.price && <p style={styles.error}>{errors.price.message}</p>}

          <textarea
            placeholder="Enter Description"
            {...register("description")}
            style={{ ...styles.input, height: 80 }}
          />
          {errors.description && (
            <p style={styles.error}>{errors.description.message}</p>
          )}

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "⏳ Creating..." : "Create Product"}
          </button>
        </form>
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
    transition: "background-color 0.3s",
  },
  error: {
    color: "red",
    fontSize: 13,
    marginTop: -10,
    marginBottom: 5,
    textAlign: "left" as const,
  },
};
