import React from "react";
import { Shield, Calendar, Droplets, CalendarDays, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

const HealthHub: React.FC = () => {
  const healthCategories = [
    {
      id: "preventive-care",
      title: "Preventive Care",
      description: "Essential preventive healthcare measures to maintain good health and prevent diseases.",
      gradient: "bg-gradient-to-br from-green-400 to-emerald-600",
      icon: Shield,
      link: "/health-content/preventive-care"
    },
    {
      id: "vaccination-schedules",
      title: "Vaccination Schedules",
      description: "Complete vaccination schedules for children and adults as recommended by health authorities.",
      gradient: "bg-gradient-to-br from-blue-400 to-indigo-600",
      icon: Calendar,
      link: "/health-content/vaccination-schedules"
    },
    {
      id: "hygiene-tips",
      title: "Hygiene Tips",
      description: "Daily hygiene practices to prevent infections and maintain personal health.",
      gradient: "bg-gradient-to-br from-purple-400 to-violet-600",
      icon: Droplets,
      link: "/health-content/hygiene-tips"
    }
  ];

  const additionalResources = [
    {
      title: "Health Calendar 2025",
      description: "Important health awareness days and vaccination campaigns throughout the year.",
      icon: CalendarDays,
      action: "View Calendar",
      color: "text-health-secondary",
      bg: "bg-orange-100 dark:bg-orange-900/20"
    },
    {
      title: "Health Directory",
      description: "Find nearby hospitals, health centers, and emergency services in your area.",
      icon: MapPin,
      action: "Find Services",
      color: "text-health-primary",
      bg: "bg-blue-100 dark:bg-blue-900/20"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Header showBackButton title="Health Awareness Hub" />

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground tracking-tight">
              Health Awareness Hub
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your comprehensive guide to better living, featuring essential health information and resources.
            </p>
          </div>

          {/* Health Categories */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {healthCategories.map((category, index) => (
              <Link key={category.id} to={category.link} className="block h-full">
                <div
                  className="h-full rounded-3xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 group bg-card flex flex-col animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`h-40 ${category.gradient} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <category.icon className="h-16 w-16 text-white drop-shadow-md transform group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                      {category.description}
                    </p>
                    <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform duration-300">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Additional Resources */}
          <div className="mb-20 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <h2 className="text-3xl font-bold mb-10 text-center text-foreground">
              Additional Resources
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {additionalResources.map((resource, index) => (
                <div key={index} className="glass-card p-8 rounded-3xl hover:bg-accent/5 transition-colors duration-300 border border-border/50">
                  <div className="flex items-start gap-6">
                    <div className={`p-4 rounded-2xl ${resource.bg} ${resource.color} shrink-0`}>
                      <resource.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl mb-3 text-foreground">
                        {resource.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {resource.description}
                      </p>
                      <Button variant="outline" className="rounded-full hover:bg-primary hover:text-white transition-colors">
                        {resource.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center animate-slide-up" style={{ animationDelay: "0.5s" }}>
            <div className="bg-gradient-health rounded-3xl p-10 md:p-16 text-white shadow-2xl max-w-4xl mx-auto relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-black/10 rounded-full blur-3xl" />

              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Have specific health questions?
                </h2>
                <p className="mb-10 text-white/90 text-lg max-w-2xl mx-auto">
                  Our AI health assistant is ready to provide personalized guidance and answer your queries instantly.
                </p>
                <Link to="/chat">
                  <Button
                    size="lg"
                    className="bg-white text-health-primary hover:bg-white/90 h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Chat with Health Assistant
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HealthHub;