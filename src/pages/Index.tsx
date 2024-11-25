import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { database } from "@/lib/firebase";
import { ref, onValue, push, set } from "firebase/database";
import { Card } from "@/components/ui/card";
import { MapPin, ShoppingCart, User } from "lucide-react";
import { toast } from "sonner";

interface Order {
  id: string;
  userId: string;
  userEmail: string;
  type: string;
  description: string;
  location: {
    lat: number;
    lng: number;
  };
  status: "pending" | "accepted" | "completed";
  createdAt: number;
}

const Index = () => {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    // Get user's location
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.error("Error getting location:", error);
        toast.error("Please enable location services to use this app");
      }
    );

    // Listen to orders
    const ordersRef = ref(database, "orders");
    const unsubscribe = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const ordersList = Object.entries(data).map(([id, order]: [string, any]) => ({
          id,
          ...order,
        }));
        setOrders(ordersList);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const createOrder = async () => {
    if (!userLocation) {
      toast.error("Please enable location services");
      return;
    }

    const newOrder = {
      userId: user!.uid,
      userEmail: user!.email,
      type: "groceries",
      description: "Need help getting groceries from the local store",
      location: userLocation,
      status: "pending",
      createdAt: Date.now(),
    };

    try {
      const orderRef = ref(database, "orders");
      const newOrderRef = push(orderRef);
      await set(newOrderRef, newOrder);
      toast.success("Order created successfully!");
    } catch (error) {
      console.error("Error creating order:", error);
      toast.error("Failed to create order");
    }
  };

  const acceptOrder = async (orderId: string) => {
    try {
      const orderRef = ref(database, `orders/${orderId}`);
      await set(orderRef, {
        ...orders.find((o) => o.id === orderId),
        status: "accepted",
        acceptedBy: user!.uid,
        acceptedAt: Date.now(),
      });
      toast.success("Order accepted!");
    } catch (error) {
      console.error("Error accepting order:", error);
      toast.error("Failed to accept order");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">LocalHelp</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>{user?.email}</span>
            </div>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Nearby Orders</h2>
            <p className="text-gray-600">Help your community by accepting orders</p>
          </div>
          <Button onClick={createOrder} className="bg-primary hover:bg-primary/90">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Create Order
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <Card key={order.id} className="p-6 animate-fade-in">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{order.type}</h3>
                  <p className="text-gray-600 text-sm">{order.description}</p>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>2.1 km away</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  Posted by: {order.userEmail}
                </div>
                {order.status === "pending" && order.userId !== user?.uid && (
                  <Button
                    onClick={() => acceptOrder(order.id)}
                    variant="outline"
                    className="hover:bg-primary/10"
                  >
                    Accept Order
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;