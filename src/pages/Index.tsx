import React from "react";
import { Phone, MessageSquare, Shield, Globe, MessageCircle, ArrowRight, Activity, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StatCard from "../components/StatCard";
import FeatureCard from "../components/FeatureCard";
import { Button } from "../components/ui/button";
import { useLanguage } from "../contexts/LanguageContext";

const Index = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/20">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 lg:pt-32 lg:pb-40">
          {/* Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl animate-pulse" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-health-secondary/10 blur-3xl" />
          </div>

          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-5xl mx-auto">
              {/* Official Portal Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-sm border border-primary/10 mb-8 animate-fade-in">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-health-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-health-secondary"></span>
                </span>
                <span className="text-sm font-medium text-primary dark:text-primary-foreground tracking-wide uppercase">
                  {t("official.portal")}
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-6xl md:text-7xl font-extrabold mb-8 text-foreground tracking-tight leading-tight animate-slide-up" style={{ animationDelay: "0.1s" }}>
                {t("digital.health.assistant")}
                <span className="text-primary block mt-2">For a Healthier Odisha</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: "0.2s" }}>
                {t("health.guidance.desc")}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-24 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                <Link to="/chat">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-health transition-all duration-300 bg-gradient-to-r from-health-blue to-primary hover:scale-105">
                    <MessageSquare className="mr-2 h-5 w-5" />
                    {t("start.health.chat")}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>

                <Link to="/health-hub">
                  <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-secondary/50 backdrop-blur-sm transition-all duration-300">
                    <Shield className="mr-2 h-5 w-5 text-health-secondary" />
                    {t("health.awareness.hub")}
                  </Button>
                </Link>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
                <div className="glass-card p-8 rounded-2xl hover:translate-y-[-5px] transition-transform duration-300">
                  <div className="text-4xl font-bold text-health-secondary mb-2">10,000+</div>
                  <div className="text-muted-foreground font-medium">{t("citizens.helped")}</div>
                </div>
                <div className="glass-card p-8 rounded-2xl hover:translate-y-[-5px] transition-transform duration-300">
                  <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
                  <div className="text-muted-foreground font-medium">{t("health.queries.resolved")}</div>
                </div>
                <div className="glass-card p-8 rounded-2xl hover:translate-y-[-5px] transition-transform duration-300">
                  <div className="text-4xl font-bold text-health-purple mb-2">3</div>
                  <div className="text-muted-foreground font-medium">{t("languages.supported")}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-24 bg-secondary/30 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">{t("key.features")}</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Everything you need to manage your health information effectively and securely.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-white dark:bg-card p-8 rounded-3xl shadow-sm border border-border/50 hover:shadow-xl transition-all duration-300 group">
                <div className="h-14 w-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("multilingual.support")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("multilingual.desc")}</p>
              </div>

              <div className="bg-white dark:bg-card p-8 rounded-3xl shadow-sm border border-border/50 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500"></div>
                <div className="h-14 w-14 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="h-7 w-7 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("ai.health.assistant")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("ai.assistant.desc")}</p>
              </div>

              <div className="bg-white dark:bg-card p-8 rounded-3xl shadow-sm border border-border/50 hover:shadow-xl transition-all duration-300 group">
                <div className="h-14 w-14 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="h-7 w-7 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("emergency.services")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("emergency.desc")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
