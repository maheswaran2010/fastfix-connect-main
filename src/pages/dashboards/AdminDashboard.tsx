import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Shield, 
  TrendingUp, 
  Users, 
  Store, 
  DollarSign, 
  CheckCircle, 
  Clock,
  LogOut,
  BarChart3,
  AlertTriangle
} from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  
  const [systemStats] = useState({
    totalUsers: 1247,
    totalShops: 89,
    totalOrders: 3456,
    totalCommission: 2890.45,
    todayCommission: 156.78,
    activeOrders: 23
  });

  const [recentOrders] = useState([
    {
      id: 1,
      orderId: "FF-2024-001",
      customer: "John Doe",
      shop: "TechFix Pro",
      service: "iPhone Screen Repair",
      amount: 120,
      commission: 2.40,
      status: "confirmed",
      date: "2024-12-24"
    },
    {
      id: 2,
      orderId: "FF-2024-002",
      customer: "Sarah Wilson",
      shop: "QuickRepair Hub",
      service: "Laptop Battery",
      amount: 89,
      commission: 1.78,
      status: "confirmed",
      date: "2024-12-24"
    },
    {
      id: 3,
      orderId: "FF-2024-003",
      customer: "Mike Johnson",
      shop: "Digital Solutions",
      service: "Data Recovery",
      amount: 250,
      commission: 5.00,
      status: "pending",
      date: "2024-12-24"
    }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variant = status === "confirmed" ? "default" : status === "pending" ? "secondary" : "destructive";
    return <Badge variant={variant}>{status}</Badge>;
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
              <Badge className="bg-gradient-to-r from-purple-600 to-blue-600">Admin Panel</Badge>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                Reports
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate("/")}
              >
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
          <h2 className="text-3xl font-bold mb-2">Admin Dashboard</h2>
          <p className="text-muted-foreground">Monitor platform operations and track commission earnings</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                Total Users
              </CardTitle>
              <div className="text-2xl font-bold">{systemStats.totalUsers.toLocaleString()}</div>
            </CardHeader>
          </Card>
          
          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Store className="h-4 w-4" />
                Total Shops
              </CardTitle>
              <div className="text-2xl font-bold">{systemStats.totalShops}</div>
            </CardHeader>
          </Card>
          
          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Total Orders
              </CardTitle>
              <div className="text-2xl font-bold">{systemStats.totalOrders.toLocaleString()}</div>
            </CardHeader>
          </Card>
          
          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Active Orders
              </CardTitle>
              <div className="text-2xl font-bold">{systemStats.activeOrders}</div>
            </CardHeader>
          </Card>
          
          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Today's Commission
              </CardTitle>
              <div className="text-2xl font-bold">${systemStats.todayCommission}</div>
            </CardHeader>
          </Card>
          
          <Card className="border-0 shadow-card-glow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Total Commission
              </CardTitle>
              <div className="text-2xl font-bold">${systemStats.totalCommission.toLocaleString()}</div>
            </CardHeader>
          </Card>
        </div>

        {/* Commission Summary */}
        <Card className="border-0 shadow-card-glow mb-8">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Commission Overview (2% per confirmed order)
            </CardTitle>
            <CardDescription>Platform commission from successful repair bookings</CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">${systemStats.todayCommission}</div>
                <div className="text-sm text-green-600">Today's Earnings</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">${(systemStats.todayCommission * 7).toFixed(2)}</div>
                <div className="text-sm text-blue-600">Weekly Projection</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">${systemStats.totalCommission.toLocaleString()}</div>
                <div className="text-sm text-purple-600">Total Earned</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders Table */}
        <Card className="border-0 shadow-card-glow">
          <CardHeader>
            <CardTitle className="text-xl">Recent Orders & Transactions</CardTitle>
            <CardDescription>Monitor all user-shop transactions and commission calculations</CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-medium">{order.orderId}</span>
                      {getStatusIcon(order.status)}
                      {getStatusBadge(order.status)}
                    </div>
                    <div className="text-sm text-muted-foreground">{order.date}</div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Customer:</span>
                      <p className="font-medium">{order.customer}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Shop:</span>
                      <p className="font-medium">{order.shop}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Service:</span>
                      <p className="font-medium">{order.service}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-muted-foreground">Amount:</span>
                        <p className="font-medium">${order.amount}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Commission:</span>
                        <p className="font-bold text-green-600">${order.commission}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="pt-6">
              <Button variant="outline" className="w-full">
                View All Transactions
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AdminDashboard;