import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Calendar } from "../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "../lib/utils";
import { toast } from "sonner";
import { useLanguage } from "../contexts/LanguageContext";

const Appointment = () => {
    const { t } = useLanguage();
    const [date, setDate] = useState<Date>();
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!date) {
            toast.error("Please select a date for your appointment.");
            return;
        }

        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        setIsSuccess(true);
        toast.success("Appointment booked successfully!");
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-background flex flex-col font-sans">
                <Header showBackButton title="Book Appointment" />
                <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
                    <Card className="max-w-md w-full border-0 shadow-2xl bg-white/80 dark:bg-card/80 backdrop-blur-xl animate-fade-in">
                        <CardContent className="pt-10 pb-10 text-center flex flex-col items-center">
                            <div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6">
                                <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
                            </div>
                            <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
                            <p className="text-muted-foreground mb-8">
                                Your appointment has been successfully scheduled. You will receive a confirmation SMS shortly.
                            </p>
                            <Button
                                onClick={() => setIsSuccess(false)}
                                className="w-full bg-health-primary hover:bg-health-primary/90"
                            >
                                Book Another Appointment
                            </Button>
                        </CardContent>
                    </Card>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/20">
            <Header showBackButton title="Book Appointment" />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    <Card className="border-0 shadow-xl bg-white/80 dark:bg-card/80 backdrop-blur-xl">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold text-primary">Schedule a Visit</CardTitle>
                            <CardDescription>
                                Fill in the details below to book an appointment with a specialist.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input id="name" placeholder="Enter your full name" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input id="phone" type="tel" placeholder="+91 98765 43210" required />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="department">Department</Label>
                                    <Select required>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Department" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="general">General Medicine</SelectItem>
                                            <SelectItem value="pediatrics">Pediatrics</SelectItem>
                                            <SelectItem value="cardiology">Cardiology</SelectItem>
                                            <SelectItem value="orthopedics">Orthopedics</SelectItem>
                                            <SelectItem value="gynecology">Gynecology</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Preferred Date</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "w-full justify-start text-left font-normal",
                                                    !date && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                                mode="single"
                                                selected={date}
                                                onSelect={setDate}
                                                initialFocus
                                                disabled={(date) => date < new Date()}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="reason">Reason for Visit (Optional)</Label>
                                    <Input id="reason" placeholder="Briefly describe your symptoms" />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-12 text-lg bg-gradient-health hover:opacity-90 transition-opacity"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Confirming...
                                        </>
                                    ) : (
                                        "Confirm Appointment"
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Appointment;
