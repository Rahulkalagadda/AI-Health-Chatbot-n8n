import React, { useState, useRef, useEffect } from "react";
import { Send, MessageSquare, Phone, Bell, User, Bot, ArrowLeft, Sparkles, Mic, MicOff } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { toast } from "sonner";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

// Speech Recognition Interface
interface IWindow extends Window {
  webkitSpeechRecognition: any;
  SpeechRecognition: any;
}

const Chat: React.FC = () => {
  const { t, language } = useLanguage();
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hello! I am your Odisha Health Assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as unknown as IWindow).SpeechRecognition || (window as unknown as IWindow).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : language === 'or' ? 'or-IN' : 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        toast.error("Could not hear you. Please try again.");
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [language]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast.error("Speech recognition is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
      toast.info("Listening...");
    }
  };

  const handleSendMessage = async () => {
    if (message.trim()) {
      setIsLoading(true);
      const userMessage: Message = {
        id: Date.now().toString(),
        text: message,
        isUser: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, userMessage]);
      const currentMessage = message;
      setMessage("");

      try {
        const response = await fetch('https://rahul-sreenidhi.app.n8n.cloud/webhook/websiteflow', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            message: currentMessage,
            language: language
          })
        });

        if (!response.ok) throw new Error('Network response was not ok');

        const responseText = await response.text();
        let responseMessage: string;

        try {
          const jsonData = JSON.parse(responseText);
          if (Array.isArray(jsonData) && jsonData.length > 0) {
            responseMessage = jsonData[0]?.output || jsonData[0]?.text || JSON.stringify(jsonData[0]);
          } else if (typeof jsonData === 'object' && jsonData !== null) {
            responseMessage = jsonData.output || jsonData.text || JSON.stringify(jsonData);
          } else {
            responseMessage = String(jsonData);
          }
        } catch {
          responseMessage = "I'm sorry, but I'm having trouble processing your message. Please try again.";
        }

        const assistantResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: responseMessage,
          isUser: false,
          timestamp: new Date()
        };

        setMessages(prev => [...prev, assistantResponse]);
      } catch (error) {
        const assistantResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: "I apologize, but I'm unable to connect right now. Please check your internet connection or try again later.",
          isUser: false,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantResponse]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/20 transition-colors duration-300">
      <Header showBackButton title="Health Assistant Chat" />

      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col h-[calc(100vh-80px)]">
        <div className="flex gap-8 max-w-7xl mx-auto w-full h-full">
          {/* Chat Area */}
          <div className="flex-1 flex flex-col h-full">
            <Card className="flex-1 flex flex-col border-0 shadow-2xl rounded-3xl overflow-hidden bg-white/80 dark:bg-card/80 backdrop-blur-xl ring-1 ring-border/50">
              {/* Chat Header */}
              <div className="bg-white dark:bg-card p-6 border-b border-border/50 flex items-center justify-between sticky top-0 z-10 backdrop-blur-md bg-opacity-90">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-health flex items-center justify-center shadow-lg">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-bold text-lg text-foreground">Odisha Health Assistant</h2>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                      Online • AI Powered
                    </div>
                  </div>
                </div>
                <Link to="/">
                  <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary">
                    <ArrowLeft className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </Link>
              </div>

              {/* Chat Messages */}
              <CardContent className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-50/50 dark:bg-black/20 scroll-smooth">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-4 ${msg.isUser ? "justify-end" : "justify-start"} animate-slide-up`}
                  >
                    {!msg.isUser && (
                      <div className="h-8 w-8 rounded-full bg-gradient-health flex items-center justify-center shadow-sm mt-1 shrink-0">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                    )}

                    <div
                      className={`rounded-2xl p-5 max-w-[80%] shadow-sm ${msg.isUser
                        ? "bg-primary text-white rounded-tr-none"
                        : "bg-white dark:bg-card text-foreground rounded-tl-none border border-border/50"
                        }`}
                    >
                      <p className="leading-relaxed text-[15px] whitespace-pre-wrap">{msg.text}</p>
                      <p
                        className={`text-[10px] mt-2 text-right ${msg.isUser ? "text-white/70" : "text-muted-foreground"
                          }`}
                      >
                        {msg.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit"
                        })}
                      </p>
                    </div>

                    {msg.isUser && (
                      <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center shadow-sm mt-1 shrink-0">
                        <User className="h-4 w-4 text-foreground" />
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-4 justify-start animate-fade-in">
                    <div className="h-8 w-8 rounded-full bg-gradient-health flex items-center justify-center shadow-sm mt-1">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="bg-white dark:bg-card rounded-2xl rounded-tl-none p-4 border border-border/50 shadow-sm flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
                      <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                      <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Chat Input */}
              <div className="p-6 bg-white dark:bg-card border-t border-border/50">
                <div className="flex gap-3 relative">
                  <Button
                    onClick={toggleListening}
                    size="icon"
                    variant="ghost"
                    className={`absolute left-2 top-2 z-10 h-10 w-10 rounded-full transition-all duration-300 ${isListening ? "bg-red-100 text-red-500 animate-pulse" : "text-muted-foreground hover:bg-secondary"
                      }`}
                  >
                    {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  </Button>

                  <Input
                    placeholder={isListening ? "Listening..." : "Type your health question here..."}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 h-14 pl-14 pr-14 rounded-full border-border/50 bg-secondary/30 focus:bg-background transition-all duration-300 focus:ring-2 focus:ring-primary/20 shadow-inner"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    size="icon"
                    className={`absolute right-2 top-2 h-10 w-10 rounded-full transition-all duration-300 ${message.trim() ? "bg-primary hover:bg-primary/90 scale-100" : "bg-muted text-muted-foreground scale-90"
                      }`}
                    disabled={isLoading || !message.trim()}
                  >
                    {isLoading ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <div className="text-center mt-3">
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                    <Sparkles className="h-3 w-3 text-primary" />
                    AI can make mistakes. Please verify important medical information.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar - Hidden on mobile, visible on large screens */}
          <div className="hidden lg:block w-80 space-y-6">
            <Card className="border-0 shadow-lg rounded-3xl overflow-hidden bg-gradient-to-br from-health-emergency/10 to-transparent">
              <CardContent className="p-6">
                <Button
                  variant="health-emergency"
                  className="w-full flex items-center gap-3 h-12 text-base shadow-lg hover:shadow-red-500/20 transition-all duration-300"
                >
                  <Phone className="h-5 w-5" />
                  Emergency Contact
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg rounded-3xl overflow-hidden bg-white/50 dark:bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <Link to="/health-hub">
                    <Button variant="outline" className="w-full justify-start h-12 rounded-xl hover:bg-primary/5 hover:text-primary hover:border-primary/20 transition-all duration-300">
                      Health Awareness Hub
                    </Button>
                  </Link>
                  <Link to="/">
                    <Button variant="outline" className="w-full justify-start h-12 rounded-xl hover:bg-primary/5 hover:text-primary hover:border-primary/20 transition-all duration-300">
                      Back to Home
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 dark:bg-blue-900/10 rounded-3xl p-6 border border-blue-100 dark:border-blue-800/30">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Did you know?</h4>
              <p className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                You can ask me about vaccination schedules, preventive care tips, or nearby health centers!
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chat;