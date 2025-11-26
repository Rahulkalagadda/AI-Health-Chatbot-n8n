import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "hi" | "or";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Header
    "govt.odisha": "Government of Odisha",
    "health.welfare": "Health & Family Welfare",
    
    // Home Page
    "official.portal": "OFFICIAL GOVERNMENT PORTAL",
    "digital.health.assistant": "Your Digital Health Assistant",
    "govt.description": "Government of Odisha - Department of Health & Family Welfare",
    "health.guidance.desc": "Get instant health guidance, vaccination schedules, and preventive care information in your preferred language.",
    "start.health.chat": "Start Health Chat",
    "health.awareness.hub": "Health Awareness Hub",
    "emergency.contact": "Emergency Contact",
    "citizens.helped": "Citizens Helped",
    "health.queries.resolved": "Health Queries Resolved",
    "languages.supported": "Languages Supported",
    "key.features": "Key Features",
    "multilingual.support": "Multilingual Support",
    "multilingual.desc": "Available in English, Hindi, and Odia",
    "ai.health.assistant": "AI Health Assistant",
    "ai.assistant.desc": "24/7 intelligent health guidance",
    "emergency.services": "Emergency Services",
    "emergency.desc": "Quick access to health centers",
    
    // Chat Page
    "health.assistant.chat": "Health Assistant Chat",
    "odisha.health.assistant": "Odisha Health Assistant",
    "type.health.question": "Type your health question here...",
    "get.health.alerts": "Get Health Alerts",
    "quick.links": "Quick Links",
    "health.department": "Health Department",
    "hello.assistant": "Hello! I'm your health assistant. How can I help you today?",
    
    // Health Hub
    "health.hub.title": "Health Awareness Hub",
    "health.hub.subtitle": "Essential health information for better living",
    "preventive.care": "Preventive Care",
    "preventive.care.desc": "Essential preventive healthcare measures to maintain good health and prevent diseases.",
    "vaccination.schedules": "Vaccination Schedules",
    "vaccination.desc": "Complete vaccination schedules for children and adults as recommended by health authorities.",
    "hygiene.tips": "Hygiene Tips",
    "hygiene.desc": "Daily hygiene practices to prevent infections and maintain personal health.",
    "learn.more": "Learn More",
    "additional.resources": "Additional Resources",
    "health.calendar": "Health Calendar 2025",
    "health.calendar.desc": "Important health awareness days and vaccination campaigns throughout the year.",
    "health.directory": "Health Directory",
    "health.directory.desc": "Find nearby hospitals, health centers, and emergency services in your area.",
    "view.calendar": "View Calendar",
    "find.services": "Find Services",
    "specific.health.questions": "Have specific health questions?",
    "chat.assistant.desc": "Chat with our AI health assistant for personalized guidance",
    "chat.health.assistant": "Chat with Health Assistant",
    
    // Content Pages
    "back.to.health.hub": "Back to Health Hub",
    "min.read": "min read",
    "last.updated": "Last updated",
    "share.content": "Share Content",
    "preventive.guidelines": "Preventive Healthcare Guidelines",
    "related.topics": "Related Topics",
    "need.more.guidance": "Need more health guidance?",
    "personalized.advice": "Chat with our AI health assistant for personalized advice",
    "ask.health.assistant": "Ask Health Assistant",
    
    // Footer
    "govt.copyright": "© 2025 Government of Odisha - Health & Family Welfare Department",
    "technical.support": "For technical support: health.support@odisha.gov.in | Emergency: 108"
  },
  
  hi: {
    // Header
    "govt.odisha": "ओडिशा सरकार",
    "health.welfare": "स्वास्थ्य एवं परिवार कल्याण",
    
    // Home Page
    "official.portal": "आधिकारिक सरकारी पोर्टल",
    "digital.health.assistant": "आपका डिजिटल स्वास्थ्य सहायक",
    "govt.description": "ओडिशा सरकार - स्वास्थ्य एवं परिवार कल्याण विभाग",
    "health.guidance.desc": "अपनी पसंदीदा भाषा में तत्काल स्वास्थ्य मार्गदर्शन, टीकाकरण कार्यक्रम और निवारक देखभाल की जानकारी प्राप्त करें।",
    "start.health.chat": "स्वास्थ्य चैट शुरू करें",
    "health.awareness.hub": "स्वास्थ्य जागरूकता केंद्र",
    "emergency.contact": "आपातकालीन संपर्क",
    "citizens.helped": "नागरिकों की सहायता की गई",
    "health.queries.resolved": "स्वास्थ्य प्रश्न हल किए गए",
    "languages.supported": "समर्थित भाषाएं",
    "key.features": "मुख्य विशेषताएं",
    "multilingual.support": "बहुभाषी सहायता",
    "multilingual.desc": "अंग्रेजी, हिंदी और उड़िया में उपलब्ध",
    "ai.health.assistant": "AI स्वास्थ्य सहायक",
    "ai.assistant.desc": "24/7 बुद्धिमान स्वास्थ्य मार्गदर्शन",
    "emergency.services": "आपातकालीन सेवाएं",
    "emergency.desc": "स्वास्थ्य केंद्रों तक त्वरित पहुंच",
    
    // Chat Page
    "health.assistant.chat": "स्वास्थ्य सहायक चैट",
    "odisha.health.assistant": "ओडिशा स्वास्थ्य सहायक",
    "type.health.question": "यहाँ अपना स्वास्थ्य प्रश्न लिखें...",
    "get.health.alerts": "स्वास्थ्य अलर्ट प्राप्त करें",
    "quick.links": "त्वरित लिंक",
    "health.department": "स्वास्थ्य विभाग",
    "hello.assistant": "नमस्ते! मैं आपका स्वास्थ्य सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
    
    // Health Hub
    "health.hub.title": "स्वास्थ्य जागरूकता केंद्र",
    "health.hub.subtitle": "बेहतर जीवन के लिए आवश्यक स्वास्थ्य जानकारी",
    "preventive.care": "निवारक देखभाल",
    "preventive.care.desc": "अच्छे स्वास्थ्य को बनाए रखने और बीमारियों को रोकने के लिए आवश्यक निवारक स्वास्थ्य देखभाल उपाय।",
    "vaccination.schedules": "टीकाकरण कार्यक्रम",
    "vaccination.desc": "स्वास्थ्य अधिकारियों द्वारा अनुशंसित बच्चों और वयस्कों के लिए पूर्ण टीकाकरण कार्यक्रम।",
    "hygiene.tips": "स्वच्छता सुझाव",
    "hygiene.desc": "संक्रमण को रोकने और व्यक्तिगत स्वास्थ्य बनाए रखने के लिए दैनिक स्वच्छता प्रथाएं।",
    "learn.more": "और जानें",
    "additional.resources": "अतिरिक्त संसाधन",
    "health.calendar": "स्वास्थ्य कैलेंडर 2025",
    "health.calendar.desc": "साल भर महत्वपूर्ण स्वास्थ्य जागरूकता दिवस और टीकाकरण अभियान।",
    "health.directory": "स्वास्थ्य निर्देशिका",
    "health.directory.desc": "अपने क्षेत्र में नजदीकी अस्पताल, स्वास्थ्य केंद्र और आपातकालीन सेवाएं खोजें।",
    "view.calendar": "कैलेंडर देखें",
    "find.services": "सेवाएं खोजें",
    "specific.health.questions": "विशिष्ट स्वास्थ्य प्रश्न हैं?",
    "chat.assistant.desc": "व्यक्तिगत मार्गदर्शन के लिए हमारे AI स्वास्थ्य सहायक के साथ चैट करें",
    "chat.health.assistant": "स्वास्थ्य सहायक के साथ चैट करें",
    
    // Content Pages
    "back.to.health.hub": "स्वास्थ्य केंद्र पर वापस जाएं",
    "min.read": "मिनट पढ़ें",
    "last.updated": "अंतिम बार अपडेट",
    "share.content": "सामग्री साझा करें",
    "preventive.guidelines": "निवारक स्वास्थ्य देखभाल दिशानिर्देश",
    "related.topics": "संबंधित विषय",
    "need.more.guidance": "अधिक स्वास्थ्य मार्गदर्शन चाहिए?",
    "personalized.advice": "व्यक्तिगत सलाह के लिए हमारे AI स्वास्थ्य सहायक के साथ चैट करें",
    "ask.health.assistant": "स्वास्थ्य सहायक से पूछें",
    
    // Footer
    "govt.copyright": "© 2025 ओडिशा सरकार - स्वास्थ्य एवं परिवार कल्याण विभाग",
    "technical.support": "तकनीकी सहायता के लिए: health.support@odisha.gov.in | आपातकाल: 108"
  },
  
  or: {
    // Header
    "govt.odisha": "ଓଡ଼ିଶା ସରକାର",
    "health.welfare": "ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିବାର କଲ୍ୟାଣ",
    
    // Home Page
    "official.portal": "ସରକାରୀ ପୋର୍ଟାଲ୍",
    "digital.health.assistant": "ଆପଣଙ୍କର ଡିଜିଟାଲ୍ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ",
    "govt.description": "ଓଡ଼ିଶା ସରକାର - ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିବାର କଲ୍ୟାଣ ବିଭାଗ",
    "health.guidance.desc": "ଆପଣଙ୍କର ପସନ୍ଦିତ ଭାଷାରେ ତୁରନ୍ତ ସ୍ୱାସ୍ଥ୍ୟ ପରାମର୍ଶ, ଟୀକାକରଣ କାର୍ଯ୍ୟସୂଚୀ ଏବଂ ପ୍ରତିରୋଧମୂଳକ ଯତ୍ନ ସୂଚନା ପାଆନ୍ତୁ।",
    "start.health.chat": "ସ୍ୱାସ୍ଥ୍ୟ ଚାଟ୍ ଆରମ୍ଭ କରନ୍ତୁ",
    "health.awareness.hub": "ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା କେନ୍ଦ୍ର",
    "emergency.contact": "ଜରୁରୀକାଳୀନ ଯୋଗାଯୋଗ",
    "citizens.helped": "ନାଗରିକମାନଙ୍କୁ ସାହାଯ୍ୟ କରାଯାଇଛି",
    "health.queries.resolved": "ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରଶ୍ନର ସମାଧାନ",
    "languages.supported": "ସମର୍ଥିତ ଭାଷାଗୁଡ଼ିକ",
    "key.features": "ମୁଖ୍ୟ ବିଶେଷତା",
    "multilingual.support": "ବହୁଭାଷୀ ସମର୍ଥନ",
    "multilingual.desc": "ଇଂରାଜୀ, ହିନ୍ଦୀ ଏବଂ ଉଡ଼ିଆରେ ଉପଲବ୍ଧ",
    "ai.health.assistant": "AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ",
    "ai.assistant.desc": "24/7 ବୁଦ୍ଧିମାନ ସ୍ୱାସ୍ଥ୍ୟ ପରାମର୍ଶ",
    "emergency.services": "ଜରୁରୀକାଳୀନ ସେବା",
    "emergency.desc": "ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ରଗୁଡ଼ିକରେ ଶୀଘ୍ର ପହଞ୍ଚିବା",
    
    // Chat Page
    "health.assistant.chat": "ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ ଚାଟ୍",
    "odisha.health.assistant": "ଓଡ଼ିଶା ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ",
    "type.health.question": "ଏଠାରେ ଆପଣଙ୍କର ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ...",
    "get.health.alerts": "ସ୍ୱାସ୍ଥ୍ୟ ସତର୍କତା ପାଆନ୍ତୁ",
    "quick.links": "ଶୀଘ୍ର ଲିଙ୍କ",
    "health.department": "ସ୍ୱାସ୍ଥ୍ୟ ବିଭାଗ",
    "hello.assistant": "ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କର ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ। ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?",
    
    // Health Hub
    "health.hub.title": "ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା କେନ୍ଦ୍ର",
    "health.hub.subtitle": "ଉନ୍ନତ ଜୀବନ ପାଇଁ ଜରୁରୀ ସ୍ୱାସ୍ଥ୍ୟ ସୂଚନା",
    "preventive.care": "ପ୍ରତିରୋଧମୂଳକ ଯତ୍ନ",
    "preventive.care.desc": "ଉତ୍ତମ ସ୍ୱାସ୍ଥ୍ୟ ବଜାୟ ରଖିବା ଏବଂ ରୋଗ ପ୍ରତିରୋଧ ପାଇଁ ଜରୁରୀ ପ୍ରତିରୋଧମୂଳକ ସ୍ୱାସ୍ଥ୍ୟସେବା ପଦକ୍ଷେପ।",
    "vaccination.schedules": "ଟୀକାକରଣ କାର୍ଯ୍ୟସୂଚୀ",
    "vaccination.desc": "ସ୍ୱାସ୍ଥ୍ୟ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ଦ୍ୱାରା ପରାମର୍ଶିତ ଶିଶୁ ଓ ବୟସ୍କମାନଙ୍କ ପାଇଁ ସମ୍ପୂର୍ଣ୍ଣ ଟୀକାକରଣ କାର୍ଯ୍ୟସୂଚୀ।",
    "hygiene.tips": "ସ୍ୱଚ୍ଛତା ପରାମର୍ଶ",
    "hygiene.desc": "ସଂକ୍ରମଣ ରୋକିବା ଏବଂ ବ୍ୟକ୍ତିଗତ ସ୍ୱାସ୍ଥ୍ୟ ବଜାୟ ରଖିବା ପାଇଁ ଦୈନନ୍ଦିନ ସ୍ୱଚ୍ଛତା ଅଭ୍ୟାସ।",
    "learn.more": "ଅଧିକ ଜାଣନ୍ତୁ",
    "additional.resources": "ଅତିରିକ୍ତ ସମ୍ବଳ",
    "health.calendar": "ସ୍ୱାସ୍ଥ୍ୟ କ୍ୟାଲେଣ୍ଡର 2025",
    "health.calendar.desc": "ବର୍ଷସାରା ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା ଦିବସ ଏବଂ ଟୀକାକରଣ ଅଭିଯାନ।",
    "health.directory": "ସ୍ୱାସ୍ଥ୍ୟ ନିର୍ଦ୍ଦେଶିକା",
    "health.directory.desc": "ଆପଣଙ୍କ ଅଞ୍ଚଳରେ ନିକଟସ୍ଥ ଡାକ୍ତରଖାନା, ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର ଏବଂ ଜରୁରୀକାଳୀନ ସେବା ଖୋଜନ୍ତୁ।",
    "view.calendar": "କ୍ୟାଲେଣ୍ଡର ଦେଖନ୍ତୁ",
    "find.services": "ସେବା ଖୋଜନ୍ତୁ",
    "specific.health.questions": "ନିର୍ଦ୍ଦିଷ୍ଟ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରଶ୍ନ ଅଛି କି?",
    "chat.assistant.desc": "ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ପାଇଁ ଆମର AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକଙ୍କ ସହ ଚାଟ୍ କରନ୍ତୁ",
    "chat.health.assistant": "ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକଙ୍କ ସହ ଚାଟ୍ କରନ୍ତୁ",
    
    // Content Pages
    "back.to.health.hub": "ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ରକୁ ଫେରନ୍ତୁ",
    "min.read": "ମିନିଟ ପଢ଼ନ୍ତୁ",
    "last.updated": "ଶେଷ ଅପଡେଟ୍",
    "share.content": "ବିଷୟବସ୍ତୁ ଅଂଶୀଦାର କରନ୍ତୁ",
    "preventive.guidelines": "ପ୍ରତିରୋଧମୂଳକ ସ୍ୱାସ୍ଥ୍ୟସେବା ନିର୍ଦ୍ଦେଶାବଳୀ",
    "related.topics": "ସମ୍ବନ୍ଧିତ ବିଷୟଗୁଡ଼ିକ",
    "need.more.guidance": "ଅଧିକ ସ୍ୱାସ୍ଥ୍ୟ ପରାମର୍ଶ ଦରକାର?",
    "personalized.advice": "ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ପାଇଁ ଆମର AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକଙ୍କ ସହ ଚାଟ୍ କରନ୍ତୁ",
    "ask.health.assistant": "ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକଙ୍କୁ ପଚାରନ୍ତୁ",
    
    // Footer
    "govt.copyright": "© 2025 ଓଡ଼ିଶା ସରକାର - ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିବାର କଲ୍ୟାଣ ବିଭାଗ",
    "technical.support": "ବୈଷୟିକ ସହାୟତା ପାଇଁ: health.support@odisha.gov.in | ଜରୁରୀକାଳ: 108"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const savedLang = localStorage.getItem("preferred-language") as Language;
    if (savedLang && ["en", "hi", "or"].includes(savedLang)) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("preferred-language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};