import React from "react";
import { Clock, Calendar, Share2, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import preventiveCareImage from "../assets/preventive-care.jpg";

const PreventiveCare: React.FC = () => {
  const guidelines = [
    "Regular health check-ups every 6 months",
    "Balanced diet with local vegetables and fruits",
    "Daily exercise - minimum 30 minutes",
    "Adequate sleep - 7-8 hours daily",
    "Avoid tobacco and alcohol consumption"
  ];

  const relatedTopics = [
    { title: "Vaccination Schedules", link: "/health-content/vaccination-schedules" },
    { title: "Hygiene Tips", link: "/health-content/hygiene-tips" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header showBackButton title="Preventive Care" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link to="/health-hub" className="text-health-secondary hover:underline">
              Back to Health Hub
            </Link>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              Preventive Care
            </h1>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>5 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Last updated: Dec 2024</span>
              </div>
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <Share2 className="h-4 w-4" />
                <span>Share Content</span>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mb-8">
            <img
              src={preventiveCareImage}
              alt="Healthcare professional providing preventive care"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Content */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold mb-4 text-health-primary">
                Preventive Healthcare Guidelines
              </h2>
              <div className="space-y-3">
                {guidelines.map((guideline, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-health-primary rounded-full mt-2"></div>
                    <p className="text-foreground">{guideline}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Related Topics */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold mb-4 text-foreground">
                Related Topics
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {relatedTopics.map((topic, index) => (
                  <Link key={index} to={topic.link}>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start h-auto p-4 hover:bg-accent"
                    >
                      {topic.title}
                    </Button>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card className="bg-gradient-health text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">
                Need more health guidance?
              </h2>
              <p className="mb-6 text-white/90">
                Chat with our AI health assistant for personalized advice
              </p>
              <Link to="/chat">
                <Button 
                  variant="secondary" 
                  size="lg"
                  className="bg-white text-health-primary hover:bg-white/90"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Ask Health Assistant
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PreventiveCare;