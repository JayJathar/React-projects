import React from "react";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";
import useProductDetails from "../../Hooks/useProductDetails";

const ProductDetails = () => {
  const { id } = useParams();

  // Use the custom hook
  const { product, loading } = useProductDetails(id);

  if (loading) return <p>Loading...</p>;

  if (!product) return <p>Product not found!</p>;

  return (
    <div className="Product-details-main">
      <h2>Title: {product.title}</h2>
      <img src={product.thumbnail} alt={product.title} />
      <p>Product Description: {product.description}</p>
      <p>Product Category: {product.category}</p>
      <p>Product Price: ₹{product.price}</p>
      <p>Product Rating: {product.rating}</p>
      <p>Product Stock: {product.stock}</p>
      <p>Product Tags: {product.tags?.join(", ")}</p>
      <p>Product Brand: {product.brand}</p>
      <p>Warranty Information: {product.warrantyInformation || "N/A"}</p>
      <p>Shipping Information: {product.shippingInformation || "N/A"}</p>
      <p>Availability Status: {product.availabilityStatus || "N/A"}</p>
    </div>
  );
};

export default ProductDetails;
