"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { createProduct, updateProduct } from "../product-api";
import { useParams, useRouter } from "next/navigation";

export function ProductForm({ product }) {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: product?.name,
      description: product?.description,
      price: product?.price,
      image: product?.image,
    },
  });
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const onSubmit = handleSubmit(async (data) => {
    console.log("Form raw data:", JSON.stringify(data, null, 2));
    try {
      if (params?.id) {
        const res = await updateProduct(params.id, {
          ...data,
          price: parseFloat(data.price),
        });
        console.log("Update response:", res);
      } else {
        await createProduct({
          ...data,
          price: parseFloat(data.price),
        });
        console.log("Product created successfully");
      }

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Error creating product:", error);
      alert("Error creating product: " + error);
    }
  });

  return (
    <form onSubmit={onSubmit}>
      <Label>Product Name</Label>
      <Input {...register("name")} />

      <Label>Description</Label>
      <Input {...register("description")} />

      <Label>Price</Label>
      <Input {...register("price")} />

      <Label>Image</Label>
      <Input {...register("image")} />

      <Button type="submit">
        {params.id ? "Update Product" : "Create Product"}
      </Button>
    </form>
  );
}
