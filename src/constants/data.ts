import { MBTIType, ZodiacSign, RelationshipStage } from './types';

export const MBTI_TYPES: MBTIType[] = [
    'INTJ', 'INTP', 'ENTJ', 'ENTP',
    'INFJ', 'INFP', 'ENFJ', 'ENFP',
    'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
    'ISTP', 'ISFP', 'ESTP', 'ESFP'
];

export const ZODIAC_SIGNS: ZodiacSign[] = [
    'Aries', 'Taurus', 'Gemini', 'Cancer',
    'Leo', 'Virgo', 'Libra', 'Scorpio',
    'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

export const RELATIONSHIP_STAGES: { label: string; value: RelationshipStage }[] = [
    { label: 'Stranger (陌生人)', value: 'STRANGER' },
    { label: 'Just Met (剛認識)', value: 'EARLY_KNOW' },
    { label: 'Crush (暗戀中)', value: 'CRUSH' },
    { label: 'Ambiguous (曖昧)', value: 'AMBIGUOUS' },
    { label: 'Dating (交往中)', value: 'DATING' },
    { label: 'Stable (穩定)', value: 'STABLE' },
    { label: 'Cold War (冷戰)', value: 'COLD' },
    { label: 'Breakup (分手)', value: 'BREAKUP' },
    { label: 'Reconnect (想復合)', value: 'RECONNECT' },
    { label: 'Workplace (職場)', value: 'WORKPLACE' },
];
