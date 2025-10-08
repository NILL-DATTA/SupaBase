import { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface ModalProps {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
}

export default function Modal({
  isOpen,
  product,
  onClose,
  onSave,
}: ModalProps) {
  const [formData, setFormData] = useState<Product | null>(product);

  useEffect(() => {
    setFormData(product);
  }, [product]);

  if (!isOpen || !formData) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3 style={headingStyle}>Edit Product</h3>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={inputStyle}
          placeholder="Product Name"
        />
        <input
          type="number"
          value={formData.price}
          onChange={(e) =>
            setFormData({ ...formData, price: parseFloat(e.target.value) })
          }
          style={inputStyle}
          placeholder="Price"
        />
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          style={textareaStyle}
          placeholder="Description"
        />
        <div style={buttonContainer}>
          <button style={saveButton} onClick={() => onSave(formData)}>
            Save
          </button>
          <button style={cancelButton} onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: "white",
  padding: 30,
  borderRadius: 12,
  width: 450,
  maxWidth: "90%",
  boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
  display: "flex",
  flexDirection: "column" as const,
  gap: 15,
};

const headingStyle = {
  marginBottom: 10,
  color: "#333",
  textAlign: "center" as const,
};

const inputStyle = {
  padding: "10px 12px",
  borderRadius: 6,
  border: "1px solid #ccc",
  fontSize: 14,
  width: "100%",
};

const textareaStyle = {
  padding: "10px 12px",
  borderRadius: 6,
  border: "1px solid #ccc",
  fontSize: 14,
  width: "100%",
  minHeight: 80,
  resize: "vertical" as const,
};

const buttonContainer = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 10,
  marginTop: 10,
};

const saveButton = {
  padding: "10px 20px",
  borderRadius: 6,
  border: "none",
  backgroundColor: "#4caf50",
  color: "white",
  cursor: "pointer",
  fontWeight: 500,
};

const cancelButton = {
  padding: "10px 20px",
  borderRadius: 6,
  border: "none",
  backgroundColor: "#f44336",
  color: "white",
  cursor: "pointer",
  fontWeight: 500,
};
