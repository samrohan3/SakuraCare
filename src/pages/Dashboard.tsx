import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Activity,
  Brain,
  Flower2,
  Baby,
  Heart,
  TrendingUp,
  ArrowRight,
  Droplets,
  Moon,
  Thermometer,
} from "lucide-react";
import AIIcon from "../components/AIIcon";
import AIHealthChatbot from "../components/AIHealthChatbot";
import AIDiseaseDetection from "../components/AIDiseaseDetection";

const quickStats = [
  { label: "Cycle Day", value: "14", sub: "Ovulation Phase", icon: Flower2, color: "text-primary" },
  { label: "Heart Rate", value: "72", sub: "bpm — Normal", icon: Heart, color: "text-coral" },
  { label: "Mood", value: "😊", sub: "Happy", icon: Brain, color: "text-lavender" },
  { label: "Sleep", value: "7.5h", sub: "Good Quality", icon: Moon, color: "text-sky" },
];

const featureLinks = [
  {
    path: "/period-tracker",
    icon: Flower2,
    label: "Cycle Tracker",
    desc: "Track & predict your cycle",
    gradient: "gradient-accent",
  },
  {
    path: "/mood-diary",
    icon: Brain,
    label: "Mood Diary",
    desc: "Journal & emotion analysis",
    gradient: "gradient-calm",
  },
  {
    path: "/health",
    icon: Activity,
    label: "Health Monitor",
    desc: "Vitals & risk detection",
    gradient: "gradient-warm",
  },
  {
    path: "/pregnancy",
    icon: Baby,
    label: "Pregnancy Care",
    desc: "Week-by-week guidance",
    gradient: "bg-lavender",
  },
];

const healthAlerts = [
  { icon: Droplets, text: "Drink more water today — hydration is low", type: "info" },
  { icon: Thermometer, text: "Slight temperature rise detected — normal for ovulation", type: "normal" },
  { icon: TrendingUp, text: "Stress levels trending down this week 🎉", type: "good" },
];

const Dashboard = () => {
  const [formData, setFormData] = useState({
    systolicBP: "",
    diastolicBP: "",
    bloodSugar: "",
    sugarType: "fasting",
    dateTime: "",
    symptoms: "",
  });

  const [analysisResult, setAnalysisResult] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate inputs
    const { systolicBP, diastolicBP, bloodSugar } = formData;
    if (!systolicBP || !diastolicBP || !bloodSugar) {
      alert("Please fill in all required fields.");
      return;
    }

    // Mock AI analysis (replace with actual AI call)
    const systolic = parseInt(systolicBP);
    const diastolic = parseInt(diastolicBP);
    const sugar = parseInt(bloodSugar);

    let bpCategory = "Normal";
    if (systolic >= 180 || diastolic >= 120) bpCategory = "Hypertensive Crisis";
    else if (systolic >= 140 || diastolic >= 90) bpCategory = "Hypertension Stage 2";
    else if (systolic >= 130 || diastolic >= 80) bpCategory = "Hypertension Stage 1";
    else if (systolic >= 120) bpCategory = "Elevated";

    let sugarCategory = "Normal";
    if (formData.sugarType === "fasting") {
      if (sugar >= 126) sugarCategory = "Diabetes";
      else if (sugar >= 100) sugarCategory = "Prediabetes";
    } else {
      if (sugar >= 200) sugarCategory = "Diabetes";
      else if (sugar >= 140) sugarCategory = "Prediabetes";
    }

    let riskLevel = "Low";
    if (bpCategory !== "Normal" || sugarCategory !== "Normal") riskLevel = "Medium";
    if ((bpCategory === "Hypertensive Crisis" || bpCategory === "Hypertension Stage 2") && sugarCategory === "Diabetes") riskLevel = "High";

    let advice = "Maintain a healthy lifestyle.";
    if (riskLevel === "Medium") advice = "Monitor your health closely and consult a doctor if symptoms persist.";
    if (riskLevel === "High") advice = "Seek immediate medical attention.";

    setAnalysisResult({
      bpCategory,
      sugarCategory,
      riskLevel,
      advice,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-8"
          >
            <AIIcon size={48} />
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Good Morning! 🌸
              </h1>
              <p className="text-muted-foreground text-sm">
                Here's your health overview for today
              </p>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {quickStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-5 shadow-card border border-border"
              >
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon size={16} className={stat.color} />
                  <span className="text-xs text-muted-foreground font-medium">
                    {stat.label}
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* AI Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Activity size={18} className="text-primary" />
              AI Health Insights
            </h2>
            <div className="space-y-3">
              {healthAlerts.map((alert, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50"
                >
                  <alert.icon size={18} className="text-primary shrink-0" />
                  <span className="text-sm text-foreground">{alert.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Feature Cards */}
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            Quick Access
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featureLinks.map((fl, i) => (
              <motion.div
                key={fl.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <Link
                  to={fl.path}
                  className="group block bg-card rounded-2xl p-5 shadow-card border border-border hover:shadow-soft transition-all"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${fl.gradient} flex items-center justify-center mb-3`}
                  >
                    <fl.icon size={18} className="text-primary-foreground" />
                  </div>
                  <p className="font-display text-sm font-semibold text-foreground mb-1">
                    {fl.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{fl.desc}</p>
                  <ArrowRight
                    size={14}
                    className="mt-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Manual Blood Pressure & Sugar Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Activity size={18} className="text-primary" />
              Manual Blood Pressure & Sugar Input
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Systolic BP (mmHg)</label>
                  <input
                    type="number"
                    name="systolicBP"
                    placeholder="120"
                    value={formData.systolicBP}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Diastolic BP (mmHg)</label>
                  <input
                    type="number"
                    name="diastolicBP"
                    placeholder="80"
                    value={formData.diastolicBP}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Blood Sugar (mg/dL)</label>
                  <input
                    type="number"
                    name="bloodSugar"
                    placeholder="100"
                    value={formData.bloodSugar}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Sugar Type</label>
                  <select
                    name="sugarType"
                    value={formData.sugarType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="fasting">Fasting</option>
                    <option value="random">Random</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Date & Time</label>
                <input
                  type="datetime-local"
                  name="dateTime"
                  value={formData.dateTime}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Optional Symptoms</label>
                <textarea
                  name="symptoms"
                  placeholder="e.g., dizziness, fatigue, headache"
                  value={formData.symptoms}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                Analyze Health Risk
              </button>
            </form>
          </motion.div>

          {/* Analysis Results */}
          {analysisResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
            >
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-primary" />
                AI Risk Analysis Results
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">BP Category</p>
                  <p className="text-lg font-semibold text-foreground">{analysisResult.bpCategory}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Sugar Category</p>
                  <p className="text-lg font-semibold text-foreground">{analysisResult.sugarCategory}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Risk Level</p>
                  <p className={`text-lg font-semibold ${analysisResult.riskLevel === 'High' ? 'text-red-500' : analysisResult.riskLevel === 'Medium' ? 'text-yellow-500' : 'text-green-500'}`}>
                    {analysisResult.riskLevel}
                  </p>
                </div>
              </div>
              <div className="bg-secondary/50 p-4 rounded-lg">
                <p className="text-sm font-medium text-foreground mb-1">Health Advice</p>
                <p className="text-sm text-foreground">{analysisResult.advice}</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* AI Disease Detection */}
      <AIDiseaseDetection />

      {/* AI Health Chatbot */}
      <AIHealthChatbot />
    </div>
  );
};

export default Dashboard;
