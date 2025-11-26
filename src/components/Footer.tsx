import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

const Footer: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-slate-800 text-white py-6 mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-sm mb-2">
            {t("govt.copyright")}
          </p>
          <p className="text-xs text-slate-400">
            {t("technical.support")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;