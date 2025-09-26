import getMyToken from "@/getMyToken";

interface OrderItem {
  _id: string;
  count: number;
  price: number;
  product: {
    title: string;
  };
}

interface Order {
  _id: string;
  totalOrderPrice: number;
  shippingAddress: {
    city: string;
    phone: string;
  };
  cartItems: OrderItem[];
}

interface ApiResponse {
  status: string;
  data: Order;
}

export default async function OrderDetails({ params }: { params: { id: string } }) {
  const token = (await getMyToken()) as string | null;

  if (!token) {
    return <h2 className="text-center text-red-600 mt-10">You must login first</h2>;
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/${params.id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const data: ApiResponse = await res.json();

  if (data.status !== "success") {
    return <h2 className="text-center text-red-600 mt-10">Order not found</h2>;
  }

  return (
    <div className="w-2/3 mx-auto my-10 p-6 shadow rounded-lg bg-white">
      <h1 className="text-2xl font-bold text-pink-700 mb-4">Order Details</h1>

      <p>
        <strong>Order ID:</strong> {data.data._id}
      </p>
      <p>
        <strong>Total Price:</strong> {data.data.totalOrderPrice} EGP
      </p>
      <p>
        <strong>City:</strong> {data.data.shippingAddress.city}
      </p>
      <p>
        <strong>Phone:</strong> {data.data.shippingAddress.phone}
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Products</h2>
      <ul className="list-disc list-inside">
        {data.data.cartItems.map((item: OrderItem) => (
          <li key={item._id}>
            {item.product.title} — {item.count} × {item.price} EGP
          </li>
        ))}
      </ul>
    </div>
  );
}
