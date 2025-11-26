import React from "react";
import { Clock, Calendar, Share2, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import vaccinationImage from "../assets/vaccination.jpg";

const VaccinationSchedules: React.FC = () => {
  const scheduleData = [
    {
      category: "Children (0-18 years):",
      items: [
        "BCG - At birth",
        "Polio drops - 6, 10, 14 weeks",
        "DPT - 6, 10, 14 weeks", 
        "Measles - 9-12 months"
      ]
    },
    {
      category: "Adults:",
      items: [
        "Tetanus booster - Every 10 years",
        "Flu vaccine - Annually for 60+ years",
        "COVID-19 - As per government guidelines"
      ]
    }
  ];

  const relatedTopics = [
    { title: "Preventive Care", link: "/health-content/preventive-care" },
    { title: "Hygiene Tips", link: "/health-content/hygiene-tips" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header showBackButton title="Vaccination Schedules" />
      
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
              Vaccination Schedules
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
              src={vaccinationImage}
              alt="Medical professional preparing vaccination"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Content */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-xl font-bold mb-6 text-health-primary">
                Vaccination Schedule for All Ages
              </h2>
              
              {scheduleData.map((section, index) => (
                <div key={index} className="mb-6">
                  <h3 className="font-semibold text-lg mb-3 text-foreground">
                    {section.category}
                  </h3>
                  <div className="space-y-2 ml-4">
                    {section.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-health-blue rounded-full mt-2"></div>
                        <p className="text-foreground">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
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

export default VaccinationSchedules;