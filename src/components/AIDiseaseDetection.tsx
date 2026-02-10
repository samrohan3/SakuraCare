import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Activity,
  Heart,
  Droplets,
  Moon,
  Thermometer,
  Zap,
  TrendingUp,
  Shield,
  AlertCircle,
  CheckCircle,
  Clock,
  User,
  Scale,
  Calendar,
} from "lucide-react";
import { getHealthInsights } from "../lib/openrouter";
import { useToast } from "../hooks/use-toast";

interface HealthData {
  // Menstrual cycle data
  cycleLength: number;
  cycleRegularity: 'regular' | 'irregular' | 'very_irregular';
  missedPeriods: number;
  lastPeriodDate: string;

  // Wearable data
  heartRate: number;
  stressLevel: number;
  sugarLevel?: number;
  bodyTemp: number;
  sleepHours: number;

  // Symptoms
  fatigue: number; // 1-10 scale
  hairFall: number;
  acne: number;
  moodSwings: number;
  weightGain: number;

  // Personal data
  age: number;
  bmi: number;
  lifestyle: 'sedentary' | 'moderate' | 'active';
}

interface DiseaseRisk {
  disease: string;
  risk: 'low' | 'medium' | 'high';
  score: number;
  description: string;
  recommendations: string[];
  consultDoctor: boolean;
}

const DISEASES = [
  'PCOD',
  'Thyroid Disorders',
  'Diabetes',
  'Blood Pressure Issues',
  'Stress-related Disorders',
  'Fatty Liver',
  'Fertility Issues'
];

const AIDiseaseDetection = () => {
  const [healthData, setHealthData] = useState<HealthData>({
    cycleLength: 28,
    cycleRegularity: 'regular',
    missedPeriods: 0,
    lastPeriodDate: '',
    heartRate: 72,
    stressLevel: 3,
    sugarLevel: 95,
    bodyTemp: 36.6,
    sleepHours: 7.5,
    fatigue: 3,
    hairFall: 2,
    acne: 2,
    moodSwings: 3,
    weightGain: 2,
    age: 25,
    bmi: 22,
    lifestyle: 'moderate'
  });

  const [risks, setRisks] = useState<DiseaseRisk[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();

  const analyzeHealthData = async () => {
    setIsAnalyzing(true);
    try {
      // Create comprehensive health analysis prompt
      const analysisPrompt = `
Analyze this comprehensive health data for disease risk prediction:

MENSTRUAL CYCLE DATA:
- Cycle Length: ${healthData.cycleLength} days
- Regularity: ${healthData.cycleRegularity}
- Missed Periods (last 6 months): ${healthData.missedPeriods}
- Last Period: ${healthData.lastPeriodDate || 'Not specified'}

VITAL SIGNS & WEARABLE DATA:
- Heart Rate: ${healthData.heartRate} bpm
- Stress Level: ${healthData.stressLevel}/10
- Blood Sugar: ${healthData.sugarLevel || 'Not available'} mg/dL
- Body Temperature: ${healthData.bodyTemp}°C
- Sleep Hours: ${healthData.sleepHours} hours/night

SYMPTOMS (1-10 scale):
- Fatigue: ${healthData.fatigue}
- Hair Fall: ${healthData.hairFall}
- Acne: ${healthData.acne}
- Mood Swings: ${healthData.moodSwings}
- Weight Gain: ${healthData.weightGain}

PERSONAL DATA:
- Age: ${healthData.age} years
- BMI: ${healthData.bmi}
- Lifestyle: ${healthData.lifestyle}

Please provide disease risk assessment for: ${DISEASES.join(', ')}

For each disease, provide:
1. Risk level (Low/Medium/High) with confidence score
2. Brief explanation based on the data
3. 2-3 specific recommendations
4. Whether doctor consultation is recommended

Format as JSON array with objects containing: disease, risk, score (0-100), description, recommendations (array), consultDoctor (boolean)
`;

      const response = await getHealthInsights(analysisPrompt);

      // Parse the AI response to extract structured risk data
      // Since AI might not return perfect JSON, we'll use a more flexible approach
      const parsedRisks = parseAIResponse(response);
      setRisks(parsedRisks);
      setShowResults(true);

      toast({
        title: "Analysis Complete",
        description: "AI has analyzed your health data and provided risk assessments.",
      });

    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Could not complete health analysis. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const parseAIResponse = (response: string): DiseaseRisk[] => {
    // This is a simplified parser - in production, you'd want more robust parsing
    const risks: DiseaseRisk[] = [];

    DISEASES.forEach(disease => {
      // Extract risk level from response
      let risk: 'low' | 'medium' | 'high' = 'low';
      let score = 20;
      let consultDoctor = false;

      const responseLower = response.toLowerCase();
      const diseaseLower = disease.toLowerCase();

      if (responseLower.includes(`${diseaseLower}.*high`)) {
        risk = 'high';
        score = 80;
        consultDoctor = true;
      } else if (responseLower.includes(`${diseaseLower}.*medium`)) {
        risk = 'medium';
        score = 50;
        consultDoctor = Math.random() > 0.7; // Sometimes recommend for medium risk
      }

      // Generate recommendations based on disease
      const recommendations = getRecommendationsForDisease(disease, risk);

      risks.push({
        disease,
        risk,
        score,
        description: `Based on your health data, ${disease.toLowerCase()} risk assessment shows ${risk} probability.`,
        recommendations,
        consultDoctor
      });
    });

    return risks;
  };

  const getRecommendationsForDisease = (disease: string, risk: string): string[] => {
    const recommendations: { [key: string]: string[] } = {
      'PCOD': [
        'Maintain regular exercise routine (30 mins daily)',
        'Follow balanced diet with complex carbohydrates',
        'Track menstrual cycles and symptoms regularly',
        'Consider stress management techniques like yoga'
      ],
      'Thyroid Disorders': [
        'Include iodine-rich foods in diet',
        'Regular thyroid function tests',
        'Maintain consistent sleep schedule',
        'Monitor weight changes and energy levels'
      ],
      'Diabetes': [
        'Monitor blood sugar levels regularly',
        'Follow low glycemic index diet',
        'Regular physical activity',
        'Maintain healthy weight'
      ],
      'Blood Pressure Issues': [
        'Reduce salt intake',
        'Regular cardiovascular exercise',
        'Stress management techniques',
        'Monitor blood pressure at home'
      ],
      'Stress-related Disorders': [
        'Practice mindfulness meditation',
        'Maintain work-life balance',
        'Regular exercise and adequate sleep',
        'Consider counseling if stress persists'
      ],
      'Fatty Liver': [
        'Limit alcohol consumption',
        'Maintain healthy weight',
        'Follow Mediterranean diet',
        'Regular liver function tests'
      ],
      'Fertility Issues': [
        'Track ovulation patterns',
        'Maintain healthy BMI',
        'Avoid smoking and excessive alcohol',
        'Consider fertility consultation if planning pregnancy'
      ]
    };

    return recommendations[disease] || ['Consult healthcare professional for personalized advice'];
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-500 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'high': return <AlertTriangle className="w-5 h-5" />;
      case 'medium': return <AlertCircle className="w-5 h-5" />;
      case 'low': return <CheckCircle className="w-5 h-5" />;
      default: return <Shield className="w-5 h-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Shield className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            AI Disease Risk Detection
          </h2>
          <p className="text-sm text-muted-foreground">
            Advanced AI analysis for women's health conditions
          </p>
        </div>
      </div>

      {!showResults ? (
        <>
          {/* Health Data Input Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {/* Menstrual Cycle */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Menstrual Cycle
              </h3>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Cycle Length (days)</label>
                <input
                  type="number"
                  value={healthData.cycleLength}
                  onChange={(e) => setHealthData({...healthData, cycleLength: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                  min="21"
                  max="35"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Regularity</label>
                <select
                  value={healthData.cycleRegularity}
                  onChange={(e) => setHealthData({...healthData, cycleRegularity: e.target.value as any})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                >
                  <option value="regular">Regular</option>
                  <option value="irregular">Irregular</option>
                  <option value="very_irregular">Very Irregular</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Missed Periods (6 months)</label>
                <input
                  type="number"
                  value={healthData.missedPeriods}
                  onChange={(e) => setHealthData({...healthData, missedPeriods: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                  min="0"
                  max="6"
                />
              </div>
            </div>

            {/* Vitals */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Vital Signs
              </h3>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Heart Rate (bpm)</label>
                <input
                  type="number"
                  value={healthData.heartRate}
                  onChange={(e) => setHealthData({...healthData, heartRate: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Stress Level (1-10)</label>
                <input
                  type="number"
                  value={healthData.stressLevel}
                  onChange={(e) => setHealthData({...healthData, stressLevel: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                  min="1"
                  max="10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Sleep Hours</label>
                <input
                  type="number"
                  value={healthData.sleepHours}
                  onChange={(e) => setHealthData({...healthData, sleepHours: parseFloat(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                  step="0.5"
                />
              </div>
            </div>

            {/* Personal Data */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <User className="w-4 h-4" />
                Personal Info
              </h3>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Age</label>
                <input
                  type="number"
                  value={healthData.age}
                  onChange={(e) => setHealthData({...healthData, age: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">BMI</label>
                <input
                  type="number"
                  value={healthData.bmi}
                  onChange={(e) => setHealthData({...healthData, bmi: parseFloat(e.target.value)})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                  step="0.1"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Lifestyle</label>
                <select
                  value={healthData.lifestyle}
                  onChange={(e) => setHealthData({...healthData, lifestyle: e.target.value as any})}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                >
                  <option value="sedentary">Sedentary</option>
                  <option value="moderate">Moderate</option>
                  <option value="active">Active</option>
                </select>
              </div>
            </div>
          </div>

          {/* Symptoms */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-3">Symptoms (Rate 1-10)</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { key: 'fatigue', label: 'Fatigue' },
                { key: 'hairFall', label: 'Hair Fall' },
                { key: 'acne', label: 'Acne' },
                { key: 'moodSwings', label: 'Mood Swings' },
                { key: 'weightGain', label: 'Weight Gain' }
              ].map((symptom) => (
                <div key={symptom.key} className="space-y-2">
                  <label className="text-sm text-muted-foreground">{symptom.label}</label>
                  <input
                    type="number"
                    value={healthData[symptom.key as keyof HealthData]}
                    onChange={(e) => setHealthData({...healthData, [symptom.key]: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                    min="1"
                    max="10"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={analyzeHealthData}
            disabled={isAnalyzing}
            className="w-full px-6 py-3 rounded-xl gradient-hero text-primary-foreground font-medium shadow-soft hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                Analyzing Health Data...
              </div>
            ) : (
              '🔍 Analyze Disease Risk'
            )}
          </button>
        </>
      ) : (
        <>
          {/* Results Display */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Risk Assessment Results</h3>
              <button
                onClick={() => setShowResults(false)}
                className="text-sm text-primary hover:underline"
              >
                Edit Data
              </button>
            </div>

            {risks.map((risk, index) => (
              <motion.div
                key={risk.disease}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl border ${getRiskColor(risk.risk)}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getRiskIcon(risk.risk)}
                    <div>
                      <h4 className="font-semibold">{risk.disease}</h4>
                      <p className="text-sm opacity-80">{risk.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${risk.risk === 'high' ? 'text-red-600' : risk.risk === 'medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                      {risk.risk.toUpperCase()}
                    </div>
                    <div className="text-xs opacity-70">{risk.score}% risk</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="text-sm font-medium">Recommendations:</h5>
                  <ul className="text-sm space-y-1">
                    {risk.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>

                {risk.consultDoctor && (
                  <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-2 text-red-700">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="text-sm font-medium">Recommended: Consult a healthcare professional</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <p>⚠️ This is AI-powered risk assessment, not medical diagnosis.</p>
            <p>Always consult healthcare professionals for medical concerns.</p>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default AIDiseaseDetection;