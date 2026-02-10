import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { Flower2, Droplets, Calendar, TrendingUp, Plus } from "lucide-react";
import { useState, useEffect } from "react";

const phases = [
  { name: "Menstrual", days: "1-5", color: "bg-primary", desc: "Period phase — rest & iron-rich foods" },
  { name: "Follicular", days: "6-13", color: "bg-coral", desc: "Energy rising — great for exercise" },
  { name: "Ovulation", days: "14-16", color: "bg-lavender", desc: "Peak fertility — highest energy" },
  { name: "Luteal", days: "17-28", color: "bg-mint", desc: "Calm phase — self-care & magnesium" },
];

const cycleDays = Array.from({ length: 28 }, (_, i) => i + 1);

const PeriodTracker = () => {
  const [userData, setUserData] = useState({
    lastPeriodStart: "",
    cycleLength: 28,
    periodLength: 5,
    symptoms: "",
  });
  const [currentDay, setCurrentDay] = useState(1);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("periodTrackerData");
    if (saved) {
      const data = JSON.parse(saved);
      setUserData(data);
      calculateCurrentDay(data.lastPeriodStart, data.cycleLength);
    }
  }, []);

  const calculateCurrentDay = (lastStart: string, cycleLen: number) => {
    if (!lastStart) return;
    const lastDate = new Date(lastStart);
    const today = new Date();
    const diffTime = today.getTime() - lastDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    const dayInCycle = ((diffDays - 1) % cycleLen) + 1;
    setCurrentDay(dayInCycle);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("periodTrackerData", JSON.stringify(userData));
    calculateCurrentDay(userData.lastPeriodStart, userData.cycleLength);
    setShowForm(false);
  };

  const getPhaseColor = (day: number) => {
    if (day <= 5) return "bg-primary text-primary-foreground";
    if (day <= 13) return "bg-coral text-primary-foreground";
    if (day <= 16) return "bg-lavender text-primary-foreground";
    return "bg-mint text-primary-foreground";
  };

  const getCurrentPhase = () => {
    if (currentDay <= 5) return "Menstrual";
    if (currentDay <= 13) return "Follicular";
    if (currentDay <= 16) return "Ovulation";
    return "Luteal";
  };

  const getNextPeriodDays = () => {
    return userData.cycleLength - currentDay + 1;
  };

  const getNextPeriodDate = () => {
    if (!userData.lastPeriodStart) return "Not set";
    const lastDate = new Date(userData.lastPeriodStart);
    const nextDate = new Date(lastDate.getTime() + userData.cycleLength * 24 * 60 * 60 * 1000);
    return nextDate.toLocaleDateString();
  };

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
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
                  <Flower2 className="text-primary" /> Cycle Tracker
                </h1>
                <p className="text-muted-foreground text-sm mt-1">
                  Track, predict, and understand your menstrual cycle
                </p>
              </div>
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                <Plus size={16} />
                Log Period
              </button>
            </div>
          </motion.div>

          {/* Input Form */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
            >
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">Log Your Period</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Last Period Start Date</label>
                    <input
                      type="date"
                      name="lastPeriodStart"
                      value={userData.lastPeriodStart}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Average Cycle Length (days)</label>
                    <input
                      type="number"
                      name="cycleLength"
                      value={userData.cycleLength}
                      onChange={handleInputChange}
                      min="21"
                      max="35"
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Period Length (days)</label>
                    <input
                      type="number"
                      name="periodLength"
                      value={userData.periodLength}
                      onChange={handleInputChange}
                      min="3"
                      max="7"
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Symptoms (optional)</label>
                  <textarea
                    name="symptoms"
                    value={userData.symptoms}
                    onChange={handleInputChange}
                    placeholder="e.g., cramps, mood swings, fatigue"
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={3}
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-secondary text-secondary-foreground px-6 py-2 rounded-lg hover:bg-secondary/90 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Current phase card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="gradient-accent rounded-2xl p-8 text-primary-foreground mb-8 shadow-glow"
          >
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-sm opacity-80">Current Phase</p>
                <p className="font-display text-3xl font-bold mt-1">{getCurrentPhase()}</p>
                <p className="text-sm opacity-80 mt-2">Day {currentDay} of {userData.cycleLength}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-80">Next Period In</p>
                <p className="font-display text-4xl font-bold">{getNextPeriodDays()}</p>
                <p className="text-sm opacity-80">days</p>
              </div>
            </div>
          </motion.div>

          {/* Cycle wheel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-primary" />
              Cycle Overview
            </h2>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: userData.cycleLength }, (_, i) => i + 1).map((day) => (
                <motion.div
                  key={day}
                  whileHover={{ scale: 1.1 }}
                  className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium cursor-pointer transition-all ${
                    day === currentDay
                      ? `${getPhaseColor(day)} ring-2 ring-offset-2 ring-primary shadow-soft`
                      : day < currentDay
                      ? `${getPhaseColor(day)} opacity-60`
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {day}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Phase legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-primary" />
              Cycle Phases
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {phases.map((phase) => (
                <div
                  key={phase.name}
                  className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50"
                >
                  <div className={`w-3 h-3 rounded-full ${phase.color} mt-1 shrink-0`} />
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {phase.name}{" "}
                      <span className="font-normal text-muted-foreground">
                        (Days {phase.days})
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{phase.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Predictions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Droplets size={18} className="text-primary" />
              AI Predictions
            </h2>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-secondary/50 text-sm text-foreground">
                🌸 Next period predicted: <strong>{getNextPeriodDate()}</strong>
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 text-sm text-foreground">
                📊 Your cycle length: <strong>{userData.cycleLength} days</strong>
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 text-sm text-foreground">
                💡 Tip: Include omega-3 rich foods during luteal phase to ease PMS
              </div>
              {userData.symptoms && (
                <div className="p-3 rounded-xl bg-secondary/50 text-sm text-foreground">
                  📝 Recent symptoms: <strong>{userData.symptoms}</strong>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default PeriodTracker;
