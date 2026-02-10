const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';

export interface OpenRouterMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface OpenRouterResponse {
  id: string;
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export async function callOpenRouter(
  messages: OpenRouterMessage[],
  model: string = 'anthropic/claude-3-haiku:beta'
): Promise<string> {
  if (!OPENROUTER_API_KEY) {
    throw new Error('OpenRouter API key not found. Please check your environment variables.');
  }

  try {
    const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'AuraSakaura Health App',
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`);
    }

    const data: OpenRouterResponse = await response.json();
    return data.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('Error calling OpenRouter API:', error);
    throw error;
  }
}

// Health-specific AI functions
export async function analyzeMoodEntry(entry: string): Promise<string> {
  const messages: OpenRouterMessage[] = [
    {
      role: 'system',
      content: 'You are a compassionate health assistant specializing in mental wellness. Analyze the user\'s mood diary entry and provide supportive insights, coping strategies, and gentle suggestions. Keep responses empathetic and encouraging.'
    },
    {
      role: 'user',
      content: `Please analyze this mood diary entry: "${entry}"`
    }
  ];

  return callOpenRouter(messages);
}

export async function getHealthInsights(vitals: Record<string, any>): Promise<string> {
  const messages: OpenRouterMessage[] = [
    {
      role: 'system',
      content: 'You are a medical AI assistant. Analyze the provided health vitals and provide insights about potential health risks, recommendations, and wellness tips. Always advise consulting healthcare professionals for medical concerns.'
    },
    {
      role: 'user',
      content: `Please analyze these health vitals: ${JSON.stringify(vitals)}`
    }
  ];

  return callOpenRouter(messages);
}

export async function getCyclePrediction(data: Record<string, any>): Promise<string> {
  const messages: OpenRouterMessage[] = [
    {
      role: 'system',
      content: 'You are a reproductive health assistant. Help users understand their menstrual cycle patterns and provide predictions based on their data. Give practical advice and reminders.'
    },
    {
      role: 'user',
      content: `Based on this cycle data: ${JSON.stringify(data)}, provide insights and predictions.`
    }
  ];

  return callOpenRouter(messages);
}