"use client";

// import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { createProduct, updateProduct } from "../product-api";
import { useParams, useRouter } from "next/navigation";

// const inputProduct = z.object({
//   name: z.string(),
//   description: z.string(),
//   price: z.string(),
//   image: z.string(),
// });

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
    try {
      if (params?.id) {
        const res = await updateProduct(params.id, {
          ...data,
          price: parseFloat(data.price),
        });
        return res;
      } else {
        const res = await createProduct({
          ...data,
          price: parseFloat(data.price),
        });
        return res;
      }
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Error creating product:", error);
      alert("Error creating product: " + error);
    }
  });

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col justify-center align-center gap-5"
    >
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
