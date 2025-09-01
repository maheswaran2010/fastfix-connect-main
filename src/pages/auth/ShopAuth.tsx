import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Store,
  Mail,
  Lock,
  MapPin,
  Wrench,
  DollarSign,
  Clock,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ShopAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    shopName: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
    services: "",
    rates: "",
    availableTimes: "",
  });

  // 🟢 Handle Shop Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const shops = JSON.parse(localStorage.getItem("shops") || "[]");
    const shop = shops.find(
      (s: any) =>
        s.email === loginData.email && s.password === loginData.password
    );

    setTimeout(() => {
      if (shop) {
        localStorage.setItem("loggedInShop", JSON.stringify(shop));
        toast({
          title: "Login Successful!",
          description: "Welcome back to your shop dashboard",
        });
        navigate("/shop/dashboard");
      } else {
        toast({
          title: "Invalid Credentials",
          description: "Please check your email or password",
          variant: "destructive",
        });
      }
      setIsLoading(false);
    }, 800);
  };

  // 🟢 Handle Shop Register
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (registerData.password !== registerData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Please ensure both passwords match",
        variant: "destructive",
      });
      return;
    }

    let shops = JSON.parse(localStorage.getItem("shops") || "[]");
    if (shops.some((s: any) => s.email === registerData.email)) {
      toast({
        title: "Email Already Exists",
        description: "Please use another email address",
        variant: "destructive",
      });
      return;
    }

    shops.push(registerData);
    localStorage.setItem("shops", JSON.stringify(shops));
    localStorage.setItem("loggedInShop", JSON.stringify(registerData));

    setIsLoading(true);
    setTimeout(() => {
      toast({
        title: "Shop Registration Successful!",
        description: "Your repair shop has been registered successfully",
      });
      navigate("/shop/dashboard");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Role Selection
          </Button>
        </div>

        <Card className="border-0 shadow-card-glow">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit">
              <Store className="h-8 w-8 text-accent" />
            </div>
            <CardTitle className="text-2xl font-bold">
              {isLogin ? "Shop Owner Portal" : "Register Your Shop"}
            </CardTitle>
            <CardDescription>
              {isLogin
                ? "Access your repair shop dashboard"
                : "Join our network of repair professionals"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      className="pl-10"
                      value={loginData.email}
                      onChange={(e) =>
                        setLoginData({ ...loginData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      className="pl-10"
                      value={loginData.password}
                      onChange={(e) =>
                        setLoginData({ ...loginData, password: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing In..." : "Access Dashboard"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="shopName">Shop Name</Label>
                  <div className="relative">
                    <Store className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="shopName"
                      placeholder="Enter your shop name"
                      className="pl-10"
                      value={registerData.shopName}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          shopName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter business email"
                      className="pl-10"
                      value={registerData.email}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Shop Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea
                      id="address"
                      placeholder="Enter your shop address"
                      className="pl-10 min-h-[80px]"
                      value={registerData.address}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          address: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="services">Services Offered</Label>
                  <div className="relative">
                    <Wrench className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea
                      id="services"
                      placeholder="e.g., Phone repair, Laptop repair, TV repair..."
                      className="pl-10 min-h-[80px]"
                      value={registerData.services}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          services: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rates">Service Rates</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea
                      id="rates"
                      placeholder="e.g., Screen repair: $50-100, Battery replacement: $30-60..."
                      className="pl-10 min-h-[80px]"
                      value={registerData.rates}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          rates: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availableTimes">Available Times</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea
                      id="availableTimes"
                      placeholder="e.g., Mon-Fri: 9AM-6PM, Sat: 10AM-4PM..."
                      className="pl-10 min-h-[80px]"
                      value={registerData.availableTimes}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          availableTimes: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Create a password"
                      className="pl-10"
                      value={registerData.password}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          password: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      className="pl-10"
                      value={registerData.confirmPassword}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          confirmPassword: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Registering Shop..." : "Register Shop"}
                </Button>
              </form>
            )}

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                {isLogin ? "Don't have a shop account?" : "Already registered?"}
                <Button
                  variant="link"
                  className="p-0 ml-1 text-accent"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? "Register shop" : "Sign in"}
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ShopAuth;
