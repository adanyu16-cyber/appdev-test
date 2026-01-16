export type MBTIType =
    | 'INTJ' | 'INTP' | 'ENTJ' | 'ENTP'
    | 'INFJ' | 'INFP' | 'ENFJ' | 'ENFP'
    | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
    | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP';

export type ZodiacSign =
    | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer'
    | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio'
    | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';

export type RelationshipStage =
    | 'STRANGER'
    | 'EARLY_KNOW'
    | 'CRUSH'
    | 'AMBIGUOUS'
    | 'DATING'
    | 'STABLE'
    | 'COLD'
    | 'BREAKUP'
    | 'RECONNECT'
    | 'WORKPLACE';

export interface TargetPersona {
    mbti: MBTIType;
    zodiac: ZodiacSign;
    birthdate: Date;
}

export interface DecisionRequest {
    target: TargetPersona;
    relationship_stage: RelationshipStage;
    intensity: number; // 1-4
}

export interface DecisionResponse {
    recommended_actions: string[];
    avoid_actions: string[];
    psychological_interpretation: string;
    risk_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}
