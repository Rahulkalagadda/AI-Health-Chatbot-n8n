import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Globe, Volume2, Eye, Sun, Moon } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage, Language } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface HeaderProps {
  showBackButton?: boolean;
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ showBackButton, title }) => {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();

  const handleBack = () => {
    navigate(-1);
  };

  const languageOptions = [
    { code: "en" as Language, label: "English", native: "English" },
    { code: "hi" as Language, label: "Hindi", native: "हिन्दी" },
    { code: "or" as Language, label: "Odia", native: "ଉଡ଼ିଆ" }
  ];

  const currentLanguage = languageOptions.find(lang => lang.code === language) || languageOptions[0];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border shadow-sm transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Left side - Logo or back button */}
          <div className="flex items-center gap-4">
            {showBackButton ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                {title && <span className="font-semibold text-lg">{title}</span>}
              </Button>
            ) : (
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-health-primary rounded-full flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-sm">♥</span>
                </div>
                <div>
                  <h1 className="font-bold text-lg text-foreground leading-none">{t("govt.odisha")}</h1>
                  <p className="text-sm text-muted-foreground">{t("health.welfare")}</p>
                </div>
              </Link>
            )}
          </div>

          {/* Right side - Language and accessibility */}
          <div className="flex items-center gap-2">
            <Link to="/appointment">
              <Button
                variant="health-primary"
                size="sm"
                className="hidden md:flex rounded-full px-4 gap-2 shadow-md hover:shadow-lg transition-all"
              >
                Book Appointment
              </Button>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full px-4 flex items-center gap-2 border-primary/20 hover:bg-primary/5"
                >
                  <Globe className="h-4 w-4 text-primary" />
                  {currentLanguage.code.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languageOptions.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`cursor-pointer ${language === lang.code ? 'bg-health-primary/10' : ''}`}
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">{lang.native}</span>
                      <span className="text-sm text-muted-foreground">{lang.label}</span>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-foreground hover:bg-accent rounded-full"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-yellow-500 transition-all" />
              ) : (
                <Moon className="h-5 w-5 text-slate-700 transition-all" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;