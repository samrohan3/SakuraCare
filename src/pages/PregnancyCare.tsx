import { useState } from "react";
import Navbar from "../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import {
  Baby,
  Calendar,
  MapPin,
  Phone,
  CheckCircle,
  Apple,
  Dumbbell,
  Heart,
  Hospital,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const weeklyTips = [
  { week: "Week 14", title: "Second Trimester Begins!", tip: "Baby is the size of a lemon 🍋. Energy levels may improve." },
  { week: "Week 15", title: "Growing Stronger", tip: "Start gentle prenatal yoga. Stay hydrated!" },
  { week: "Week 16", title: "Movement Begins", tip: "You might start feeling flutters. Eat calcium-rich foods." },
];

const appointments = [
  { date: "Feb 15, 2026", doctor: "Dr. Priya Sharma", type: "Routine Checkup", confirmed: true },
  { date: "Mar 10, 2026", doctor: "Dr. Priya Sharma", type: "Ultrasound Scan", confirmed: false },
  { date: "Apr 05, 2026", doctor: "Dr. Meera Patel", type: "Blood Work", confirmed: false },
];

const dietPlan = [
  { meal: "Breakfast", items: "Oatmeal with berries, folic acid supplement" },
  { meal: "Lunch", items: "Leafy greens salad, grilled salmon, brown rice" },
  { meal: "Snack", items: "Yogurt with nuts, fresh fruit" },
  { meal: "Dinner", items: "Lentil soup, whole wheat bread, steamed veggies" },
];

const nearbyClinics = [
  { name: "Dr. Priya Sharma", clinic: "MothersBliss Women's Clinic", address: "12 MG Road, Sector 5", phone: "+91 98765 43210", specialty: "Obstetrics & Gynecology" },
  { name: "Dr. Meera Patel", clinic: "Bloom Maternity Centre", address: "45 Lakeview Avenue, Koramangala", phone: "+91 99887 65432", specialty: "High-Risk Pregnancy" },
  { name: "Dr. Anjali Verma", clinic: "NestCare Hospital", address: "78 Park Street, Indiranagar", phone: "+91 91234 56789", specialty: "Prenatal & Postnatal Care" },
  { name: "Dr. Sunita Rao", clinic: "HerHealth Multispeciality", address: "23 Gandhi Nagar, JP Nagar", phone: "+91 90001 12233", specialty: "Fertility & Pregnancy" },
];

const PregnancyCare = () => {
  const [pregnancyStatus, setPregnancyStatus] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState("");

  const handleContinue = () => {
    setPregnancyStatus(selectedOption);
  };

  // Onboarding screen
  if (!pregnancyStatus) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20 pb-12 px-4">
          <div className="container mx-auto max-w-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card rounded-2xl p-8 shadow-card border border-border text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <Baby className="text-primary" size={28} />
              </div>
              <h1 className="font-display text-xl font-bold text-foreground mb-2">
                Pregnancy Care
              </h1>
              <p className="text-muted-foreground text-sm mb-6">
                Let us know your current status so we can personalize your experience.
              </p>

              <RadioGroup
                value={selectedOption}
                onValueChange={setSelectedOption}
                className="space-y-3 text-left mb-6"
              >
                <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors">
                  <RadioGroupItem value="pregnant" id="pregnant" />
                  <Label htmlFor="pregnant" className="cursor-pointer flex-1">
                    <p className="font-semibold text-foreground text-sm">Yes, I'm pregnant 🤰</p>
                    <p className="text-xs text-muted-foreground">Get week-by-week guidance, diet plans & doctor scheduling</p>
                  </Label>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors">
                  <RadioGroupItem value="planning" id="planning" />
                  <Label htmlFor="planning" className="cursor-pointer flex-1">
                    <p className="font-semibold text-foreground text-sm">Planning to conceive 💭</p>
                    <p className="text-xs text-muted-foreground">Pre-pregnancy tips, fertility guidance & health checkups</p>
                  </Label>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors">
                  <RadioGroupItem value="not-pregnant" id="not-pregnant" />
                  <Label htmlFor="not-pregnant" className="cursor-pointer flex-1">
                    <p className="font-semibold text-foreground text-sm">No, not pregnant</p>
                    <p className="text-xs text-muted-foreground">Explore general women's health & wellness resources</p>
                  </Label>
                </div>
              </RadioGroup>

              <Button
                onClick={handleContinue}
                disabled={!selectedOption}
                className="w-full rounded-xl"
                size="lg"
              >
                Continue
              </Button>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  // Not pregnant / planning view
  if (pregnancyStatus === "not-pregnant" || pregnancyStatus === "planning") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20 pb-12 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
                <Baby className="text-primary" />
                {pregnancyStatus === "planning" ? "Pre-Pregnancy Planning" : "Women's Health"}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {pregnancyStatus === "planning"
                  ? "Preparing your body for a healthy pregnancy"
                  : "Explore health resources & find specialists near you"}
              </p>
            </motion.div>

            {/* Nearby Doctors & Clinics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
            >
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Hospital size={18} className="text-primary" />
                Doctors & Clinics Near You
              </h2>
              <div className="space-y-3">
                {nearbyClinics.map((doc, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                    className="p-4 rounded-xl bg-secondary/50 flex items-start justify-between gap-3"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{doc.name}</p>
                      <p className="text-xs text-primary font-medium">{doc.specialty}</p>
                      <p className="text-xs text-muted-foreground mt-1">{doc.clinic} · {doc.address}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <a
                        href={`https://www.google.com/maps/search/${encodeURIComponent(doc.clinic + " " + doc.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Navigation size={14} />
                      </a>
                      <a
                        href={`tel:${doc.phone}`}
                        className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Phone size={14} />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="text-center">
              <Button variant="outline" onClick={() => setPregnancyStatus(null)} className="rounded-xl">
                ← Change Status
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Pregnant view (original content + nearby doctors)
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
              <Baby className="text-primary" /> Pregnancy Care
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Week-by-week AI guidance for a healthy pregnancy
            </p>
          </motion.div>

          {/* Current week banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="gradient-warm rounded-2xl p-8 text-primary-foreground mb-8 shadow-glow"
          >
            <p className="text-sm opacity-80">Currently</p>
            <p className="font-display text-3xl font-bold mt-1">Week 14</p>
            <p className="text-sm opacity-80 mt-2">
              🍋 Baby is about 3.4 inches — the size of a lemon!
            </p>
            <div className="mt-4 h-2 bg-primary-foreground/20 rounded-full">
              <motion.div
                className="h-full bg-primary-foreground/60 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "35%" }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </div>
            <p className="text-xs opacity-60 mt-1">35% of pregnancy completed</p>
          </motion.div>

          {/* Weekly guidance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-primary" />
              Upcoming Weeks
            </h2>
            <div className="space-y-4">
              {weeklyTips.map((w, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl ${
                    i === 0 ? "bg-primary/10 border border-primary/20" : "bg-secondary/50"
                  }`}
                >
                  <p className="font-semibold text-sm text-foreground">
                    {w.week}: {w.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{w.tip}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Nearby Doctors & Clinics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Hospital size={18} className="text-primary" />
              Doctors & Clinics Near You
            </h2>
            <div className="space-y-3">
              {nearbyClinics.map((doc, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-secondary/50 flex items-start justify-between gap-3"
                >
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{doc.name}</p>
                    <p className="text-xs text-primary font-medium">{doc.specialty}</p>
                    <p className="text-xs text-muted-foreground mt-1">{doc.clinic} · {doc.address}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <a
                      href={`https://www.google.com/maps/search/${encodeURIComponent(doc.clinic + " " + doc.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                      <Navigation size={14} />
                    </a>
                    <a
                      href={`tel:${doc.phone}`}
                      className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                      <Phone size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Doctor Appointments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Heart size={18} className="text-primary" />
              Doctor Appointments
            </h2>
            <div className="space-y-3">
              {appointments.map((apt, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/50"
                >
                  <div className="flex items-start gap-3">
                    {apt.confirmed ? (
                      <CheckCircle size={18} className="text-mint mt-0.5" />
                    ) : (
                      <Calendar size={18} className="text-muted-foreground mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-semibold text-foreground">{apt.type}</p>
                      <p className="text-xs text-muted-foreground">
                        {apt.doctor} · {apt.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                      <MapPin size={14} />
                    </button>
                    <button className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                      <Phone size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Diet Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Apple size={18} className="text-primary" />
              Today's Nutrition Plan
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {dietPlan.map((meal) => (
                <div key={meal.meal} className="p-3 rounded-xl bg-secondary/50">
                  <p className="text-sm font-semibold text-foreground">{meal.meal}</p>
                  <p className="text-xs text-muted-foreground mt-1">{meal.items}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Exercise */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Dumbbell size={18} className="text-primary" />
              Recommended Exercises
            </h2>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-secondary/50 text-sm text-foreground">
                🧘 Prenatal Yoga — 20 min gentle stretching
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 text-sm text-foreground">
                🚶 Walking — 30 min light-paced walk
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 text-sm text-foreground">
                💆 Breathing exercises — 10 min deep breathing for relaxation
              </div>
            </div>
          </motion.div>

          <div className="text-center">
            <Button variant="outline" onClick={() => setPregnancyStatus(null)} className="rounded-xl">
              ← Change Status
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PregnancyCare;
