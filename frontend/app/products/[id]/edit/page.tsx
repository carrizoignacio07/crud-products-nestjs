import type { newProduct } from "@/types";

const BACKEND_URL = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

async function handleResponse(res: Response) {
  const contentType = res.headers.get("content-type");

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API error ${res.status}: ${body.slice(0, 300)}`);
  }

  if (!contentType?.includes("application/json")) {
    const body = await res.text();
    throw new Error(
      `Expected JSON, received ${contentType}: ${body.slice(0, 300)}`,
    );
  }

  return res.json();
}

export async function getProducts() {
  const res = await fetch(`${BACKEND_URL}/api/products`, {
    cache: "no-store",
  });

  return handleResponse(res);
}

export async function getProduct(id: string) {
  const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
    cache: "no-store",
  });

  return handleResponse(res);
}

export async function createProduct(productData: newProduct) {
  const res = await fetch(`${BACKEND_URL}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productData),
  });

  return handleResponse(res);
}

export async function deleteProduct(id: string) {
  const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
    method: "DELETE",
  });

  return handleResponse(res);
}

export async function updateProduct(id: string, productData: newProduct) {
  const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productData),
    cache: "no-store",
  });

  return handleResponse(res);
}
