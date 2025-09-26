import { jwtDecode } from "jwt-decode";
import getMyToken from "@/getMyToken";

interface DecodedToken {
  sub: string;
  [key: string]: unknown; // بدل any
}

interface CartItem {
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
  cartItems: CartItem[];
}

export default async function AllOrders() {
  const token = (await getMyToken()) as string | null;

  if (!token) {
    return (
      <h2 className="text-center text-red-600 mt-10">
        You must login first
      </h2>
    );
  }

  const decoded = jwtDecode<DecodedToken>(token);

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${decoded.sub}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const data: Order[] = await res.json();

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <h2 className="text-center text-gray-600 mt-10">No orders found</h2>
    );
  }

  return (
    <div className="w-2/3 mx-auto my-10">
      <h1 className="text-3xl font-bold text-pink-700 mb-6">My Orders</h1>

      <div className="space-y-6">
        {data.map((order) => (
          <div key={order._id} className="p-5 shadow rounded-lg bg-white">
            <h2 className="text-xl font-semibold text-gray-800">
              Order #{order._id}
            </h2>
            <p>
              <strong>Total:</strong> {order.totalOrderPrice} EGP
            </p>
            <p>
              <strong>City:</strong> {order.shippingAddress.city}
            </p>
            <p>
              <strong>Phone:</strong> {order.shippingAddress.phone}
            </p>

            <h3 className="text-lg font-medium mt-4">Products:</h3>
            <ul className="list-disc list-inside">
              {order.cartItems.map((item) => (
                <li key={item._id}>
                  {item.product.title} — {item.count} × {item.price} EGP
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
