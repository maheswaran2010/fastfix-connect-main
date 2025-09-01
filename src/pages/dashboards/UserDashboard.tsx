import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Clock,
  DollarSign,
  Star,
  User,
  LogOut,
  History,
} from "lucide-react";

const UserDashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  // LocalStorage la user data fetch
  useEffect(() => {
    const loggedInUser = JSON.parse(
      localStorage.getItem("loggedInUser") || "null"
    );

    if (loggedInUser) {
      setUser(loggedInUser);
    } else {
      navigate("/user/auth"); // login panna illa na redirect
    }
  }, [navigate]);

  // Mock data for nearby shops
  const nearbyShops = [
    {
      id: 1,
      name: "TechFix Pro",
      location: "123 Main St, Downtown",
      distance: "0.5 miles",
      rating: 4.8,
      services: ["Phone Repair", "Laptop Repair", "Screen Replacement"],
      estimatedCost: "$50-150",
      estimatedTime: "1-3 hours",
      availability: "Available Now",
    },
    {
      id: 2,
      name: "QuickRepair Hub",
      location: "456 Tech Ave, City Center",
      distance: "1.2 miles",
      rating: 4.6,
      services: ["TV Repair", "Gaming Console", "Tablet Repair"],
      estimatedCost: "$30-200",
      estimatedTime: "2-4 hours",
      availability: "Available Today",
    },
    {
      id: 3,
      name: "Digital Solutions",
      location: "789 Repair Blvd, Tech District",
      distance: "2.1 miles",
      rating: 4.9,
      services: ["Computer Repair", "Data Recovery", "Network Setup"],
      estimatedCost: "$75-300",
      estimatedTime: "1-2 days",
      availability: "Book for Tomorrow",
    },
  ];

  const filteredShops = nearbyShops.filter(
    (shop) =>
      shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.services.some((service) =>
        service.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/user/auth");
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
              <Badge variant="secondary">User Dashboard</Badge>
            </div>
            <div className="flex items-center gap-4">
              {user && (
                <div className="text-sm text-muted-foreground text-right">
                  👤 {user.name} <br />
                  📧 {user.email} <br />
                  📞 {user.phone}
                </div>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/user/profile")}
              >
                <History className="h-4 w-4 mr-2" /> History
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/user/profile")}
              >
                <User className="h-4 w-4 mr-2" /> Profile
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-4">
            Find Repair Services Near You
          </h2>
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for shops or repair services..."
              className="pl-12 h-12 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Shop Listings */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold">
            {filteredShops.length} Repair Shops Found
          </h3>
          <div className="grid gap-6">
            {filteredShops.map((shop) => (
              <Card
                key={shop.id}
                className="border-0 shadow-card-glow hover:shadow-tech transition-all duration-300 cursor-pointer"
                onClick={() => navigate(`/user/shop/${shop.id}`)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl font-bold">
                        {shop.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 text-base mt-2">
                        <MapPin className="h-4 w-4" /> {shop.location} •{" "}
                        {shop.distance}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{shop.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Services Offered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {shop.services.map((service, index) => (
                        <Badge key={index} variant="secondary">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                        <DollarSign className="h-4 w-4" /> Cost
                      </div>
                      <div className="font-semibold">{shop.estimatedCost}</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" /> Time
                      </div>
                      <div className="font-semibold">{shop.estimatedTime}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-muted-foreground">
                        Availability
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {shop.availability}
                      </Badge>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Button variant="hero" className="w-full">
                      View Shop Details & Book
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredShops.length === 0 && (
            <Card className="text-center py-12">
              <CardContent>
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No shops found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search terms or check back later.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
