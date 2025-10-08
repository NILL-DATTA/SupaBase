"use client";

import { supabase } from "@/app/supaBase";
import { useEffect, useState } from "react";
import Modal from "../../../../component/modal/modal";
import AuthGuard from "../../../../component/authGuard/AuthGurad";

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setProducts([]);
    } else {
      setProducts(data || []);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    const { data, error } = await supabase
      .from("products")
      .delete()
      .eq("id", id)
      .select();
    if (error) {
      alert("Delete failed: " + error.message);
    } else {
      alert("Product deleted successfully!");
      fetchProducts();
    }
  };

  const handleUpdate = async (updatedProduct: Product) => {
    const { data, error } = await supabase
      .from("products")
      .update({
        name: updatedProduct.name,
        price: updatedProduct.price,
        description: updatedProduct.description,
      })
      .eq("id", updatedProduct.id)
      .select();

    if (!error) {
      setIsModalOpen(false);
      setEditingProduct(null);
      fetchProducts();
    } else {
      console.error("Update failed:", error.message);
    }
  };

  if (loading) return <p style={{textAlign:"center"}}>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
      <AuthGuard>
   <div style={{ padding: 20 }}>
      {products.length === 0 ? (
        <p style={{ textAlign: "center" }}>No products found.</p>
      ) : (
        <>
          <h2 style={{ marginBottom: 20 }}>Product List</h2>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Price (₹)</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td style={styles.td}>{product.name}</td>
                  <td style={styles.td}>{product.price.toFixed(2)}</td>
                  <td style={styles.td}>{product.description}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.editButton}
                      onClick={() => {
                        setEditingProduct(product);
                        setIsModalOpen(true);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      style={styles.deleteButton}
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      <Modal
        isOpen={isModalOpen}
        product={editingProduct}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleUpdate}
      />
    </div>
       </AuthGuard>
 
  );
}

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
  },
  th: {
    border: "1px solid #ddd",
    padding: "12px",
    backgroundColor: "#f2f2f2",
    textAlign: "left" as const,
  },
  td: {
    border: "1px solid #ddd",
    padding: "12px",
  },
  editButton: {
    marginRight: 10,
    padding: "6px 12px",
    borderRadius: 4,
    border: "none",
    backgroundColor: "#4caf50",
    color: "white",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "6px 12px",
    borderRadius: 4,
    border: "none",
    backgroundColor: "#f44336",
    color: "white",
    cursor: "pointer",
  },
};
