// src/types/product.ts
export interface Product {
  id: string;
  title: string;
  imageCover: string;
  category: {
    name: string;
  };
  price: number;
  ratingsAverage: number;
}
