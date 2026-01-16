import { DecisionRequest, DecisionResponse } from '../constants/types';

// Toggle this to use real API (requires API Service URL)
const USE_REAL_API = false;
const API_URL = 'https://api.openai.com/v1/chat/completions'; // Example standard endpoint
// For custom backend: 'https://your-backend.com/api/v1/decision'

export const analyzeBehavior = async (request: DecisionRequest): Promise<DecisionResponse> => {
    if (USE_REAL_API) {
        return callRealApi(request);
    }
    return callMockApi(request);
};

const callMockApi = async (request: DecisionRequest): Promise<DecisionResponse> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock Result Logic based on simple rules
    const highRisk = request.intensity >= 3;
    const isCrush = request.relationship_stage === 'CRUSH';

    return {
        recommended_actions: [
            isCrush ? "Find valid reasons to message (製造合理的聯繫理由)" : "Keep interactions casual (保持輕鬆互動)",
            "Use shared interests to start conversation (用共同興趣開啟話題)",
            "Reply with similar frequency/length (鏡像模仿對方的回覆頻率)"
        ],
        avoid_actions: [
            "Over-analyzing their every move (過度解讀對方的行為)",
            "Double texting without reply (對方未回覆前連續傳訊)",
            highRisk ? "Confessing feelings too early (太早告白)" : "Being too passive (過於被動)"
        ],
        psychological_interpretation: `The target (${request.target.mbti} / ${request.target.zodiac}) likely views your behavior (Intensity: ${request.intensity}) as ${highRisk ? 'potentially overwhelming if not careful' : 'friendly and harmless'}. Since you act as ${request.relationship_stage}, patience is key.`,
        risk_level: highRisk ? 'HIGH' : 'MEDIUM'
    };
};

const callRealApi = async (request: DecisionRequest): Promise<DecisionResponse> => {
    // Example implementation for calling a backend or LLM directly
    // Note: Calling LLM directly from client exposes API Key. Better to use a backend proxy.

    const prompt = `
    Analyze relationship decision:
    Target: ${request.target.mbti}, ${request.target.zodiac}, Age: Unknown.
    Stage: ${request.relationship_stage}
    Intensity: ${request.intensity}
    Return JSON with fields: recommended_actions[], avoid_actions[], psychological_interpretation, risk_level (LOW/MEDIUM/HIGH/CRITICAL).
  `;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // 'Authorization': 'Bearer YOUR_API_KEY'
            },
            body: JSON.stringify({
                // Adapt schema to your backend or OpenAI
                messages: [{ role: 'user', content: prompt }]
            })
        });

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const data = await response.json();
        // Transform data to DecisionResponse if necessary
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};
