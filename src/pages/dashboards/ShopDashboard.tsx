import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import {
  Store,
  Settings,
  Clock,
  DollarSign,
  CheckCircle,
  XCircle,
  User,
  LogOut,
  Bell,
  TrendingUp,
} from "lucide-react";

const ShopDashboard = () => {
  const navigate = useNavigate();
  const [pendingOrders] = useState([
    {
      id: 1,
      customerName: "John Doe",
      product: "iPhone 13 Pro",
      issue: "Screen replacement",
      requestedDate: "Today",
      estimatedCost: "$120",
      customerPhone: "+1 (555) 123-4567",
    },
    {
      id: 2,
      customerName: "Sarah Wilson",
      product: "MacBook Air",
      issue: "Battery replacement",
      requestedDate: "Tomorrow",
      estimatedCost: "$89",
      customerPhone: "+1 (555) 987-6543",
    },
    {
      id: 3,
      customerName: "Mike Johnson",
      product: "Samsung Galaxy S21",
      issue: "Water damage repair",
      requestedDate: "Dec 28",
      estimatedCost: "$150",
      customerPhone: "+1 (555) 456-7890",
    },
  ]);

  const [stats] = useState({
    todayOrders: 5,
    weeklyEarnings: 850,
    pendingBookings: pendingOrders.length,
    completedOrders: 23,
  });

  const handleAcceptOrder = (orderId: number) => {
    // Handle accept logic
    console.log("Accepted order:", orderId);
  };

  const handleRejectOrder = (orderId: number) => {
    // Handle reject logic
    console.log("Rejected order:", orderId);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold bg-hero-gradient bg-clip-text text-transparent">
                Fastfixify
              </h1>
              <Badge variant="secondary">Shop Dashboard</Badge>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/shop/settings")}
              >
                <Settings className="h-4 w-4 mr-2" />
                Shop Settings
              </Button>
              <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">
            Welcome back, TechFix Pro!
          </h2>
          <p className="text-muted-foreground">
            Manage your repair shop and incoming orders
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Today's Orders
              </CardTitle>
              <div className="text-2xl font-bold">{stats.todayOrders}</div>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Weekly Earnings
              </CardTitle>
              <div className="text-2xl font-bold">${stats.weeklyEarnings}</div>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Bookings
              </CardTitle>
              <div className="text-2xl font-bold">{stats.pendingBookings}</div>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed Orders
              </CardTitle>
              <div className="text-2xl font-bold">{stats.completedOrders}</div>
            </CardHeader>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card
            className="border-0 shadow-card-glow cursor-pointer hover:shadow-tech transition-all"
            onClick={() => navigate("/shop/services")}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Update Services
              </CardTitle>
              <CardDescription>
                Manage repair services and rates
              </CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="border-0 shadow-card-glow cursor-pointer hover:shadow-tech transition-all"
            onClick={() => navigate("/shop/schedule")}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Set Schedule
              </CardTitle>
              <CardDescription>Manage available time slots</CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="border-0 shadow-card-glow cursor-pointer hover:shadow-tech transition-all"
            onClick={() => navigate("/shop/analytics")}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                View Analytics
              </CardTitle>
              <CardDescription>Track performance and earnings</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Pending Orders */}
        <Card className="border-0 shadow-card-glow">
          <CardHeader>
            <CardTitle className="text-xl">Incoming Booking Requests</CardTitle>
            <CardDescription>
              Review and respond to customer repair requests
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {pendingOrders.map((order) => (
              <div key={order.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-lg">
                      {order.customerName}
                    </h4>
                    <p className="text-muted-foreground">
                      {order.customerPhone}
                    </p>
                  </div>
                  <Badge variant="outline">{order.requestedDate}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-muted-foreground">
                      Product:
                    </span>
                    <p className="font-medium">{order.product}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">
                      Issue:
                    </span>
                    <p className="font-medium">{order.issue}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold">{order.estimatedCost}</span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRejectOrder(order.id)}
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                    <Button
                      variant="hero"
                      size="sm"
                      onClick={() => handleAcceptOrder(order.id)}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Accept
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {pendingOrders.length === 0 && (
              <div className="text-center py-8">
                <Store className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  No pending orders
                </h3>
                <p className="text-muted-foreground">
                  New booking requests will appear here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ShopDashboard;
