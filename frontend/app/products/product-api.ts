import { newProduct } from "@/types";

export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export async function getProducts() {
  const data = await fetch(`${BACKEND_URL}/api/products`, {
    cache: "no-store",
  });
  return await data.json();
}

export async function getProduct(id: string) {
  const data = await fetch(`${BACKEND_URL}/api/products/${id}`, {
    cache: "no-store",
  });

  return await data.json();
}

export async function createProduct(productData: newProduct) {
  console.log("Sending to backend:", `${BACKEND_URL}/api/products`);
  console.log("Data:", JSON.stringify(productData));
  const res = await fetch(`${BACKEND_URL}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });
  console.log("Response status:", res.status);
  const data = await res.json();
  console.log("Response data:", data);
  return data;
}

export async function deleteProduct(id: string) {
  const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
    method: "DELETE",
  });
  return await res.json();
}

export async function updateProduct(id: string, newProduct: newProduct) {
  const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newProduct),
    cache: "no-store",
  });
  return await res.json();
}
