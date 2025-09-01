import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Users, Store, Shield, Wrench, Zap } from "lucide-react";

const RoleSelection = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: "User",
      description: "Find and book repair services for your electronic devices",
      icon: Users,
      path: "/user/auth",
      gradient: "bg-hero-gradient",
      features: ["Find nearby repair shops", "Compare prices & services", "Book repair slots", "Track repair progress"]
    },
    {
      title: "Shop Owner", 
      description: "Manage your repair shop and accept customer bookings",
      icon: Store,
      path: "/shop/auth",
      gradient: "bg-tech-gradient",
      features: ["Manage shop profile", "Set service rates", "Accept/reject bookings", "Track earnings"]
    },
    {
      title: "Admin",
      description: "Monitor platform operations and manage commission",
      icon: Shield,
      path: "/admin/auth", 
      gradient: "bg-gradient-to-br from-purple-600 to-blue-600",
      features: ["View all transactions", "Monitor commission", "Manage disputes", "System analytics"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Wrench className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-hero-gradient bg-clip-text text-transparent">
                Fastfixify
              </h1>
              <p className="text-muted-foreground">Smart Electronic Product Repair Service</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto mb-12">
            <h2 className="text-5xl font-bold mb-6 leading-tight">
              Choose Your <span className="bg-hero-gradient bg-clip-text text-transparent">Role</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Whether you're looking to repair your device, run a repair business, or manage the platform, 
              we have the right solution for you.
            </p>
          </div>

          {/* Role Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {roles.map((role) => (
              <Card 
                key={role.title} 
                className="relative overflow-hidden border-0 shadow-card-glow hover:shadow-tech transition-all duration-300 hover:scale-105 group cursor-pointer"
                onClick={() => navigate(role.path)}
              >
                <div className={`absolute inset-0 ${role.gradient} opacity-10`} />
                <CardHeader className="relative z-10 text-center pb-4">
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                    <role.icon className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold">{role.title}</CardTitle>
                  <CardDescription className="text-base">{role.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="relative z-10 space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {role.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    variant="hero" 
                    className="w-full mt-6"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(role.path);
                    }}
                  >
                     {role.title}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 Fastfixify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default RoleSelection;