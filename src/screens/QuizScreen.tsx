import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    Alert,
    Modal,
    ScrollView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { QUIZ_QUESTIONS, MBTI_LOOKUP, MBTIResult } from '../constants/quizData';

export default function QuizScreen() {
    const navigation = useNavigation<any>();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<string[]>([]);
    const [showResultModal, setShowResultModal] = useState(false);
    const [results, setResults] = useState<MBTIResult[]>([]);

    const question = QUIZ_QUESTIONS[currentIndex];

    const handleAnswer = (optionIndex: number) => {
        const letters = ['A', 'B', 'C', 'D'];
        const chosenLetter = letters[optionIndex];

        const newAnswers = [...answers, chosenLetter];
        setAnswers(newAnswers);

        if (currentIndex < QUIZ_QUESTIONS.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            finishQuiz(newAnswers);
        }
    };

    const finishQuiz = (finalAnswers: string[]) => {
        const key = finalAnswers.join('-');
        const matches = MBTI_LOOKUP[key]; // Array of { mbti, prob }

        if (matches && matches.length > 0) {
            setResults(matches);
            setShowResultModal(true);
        } else {
            Alert.alert(
                "No Match Found",
                "Could not determine a specific MBTI from these answers. Please try again or select manually.",
                [{ text: "OK", onPress: () => navigation.goBack() }]
            );
        }
    };

    const selectMBTI = (mbti: string) => {
        setShowResultModal(false);
        navigation.navigate('Input', { mbti });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.progressText}>
                    Question {currentIndex + 1} / {QUIZ_QUESTIONS.length}
                </Text>
            </View>

            <View style={styles.questionContainer}>
                <Text style={styles.questionTitle}>{question.title}</Text>
                <Text style={styles.questionDesc}>{question.description}</Text>
            </View>

            <View style={styles.optionsContainer}>
                {question.options.map((opt, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.optionButton}
                        onPress={() => handleAnswer(index)}
                    >
                        <View style={styles.optionLabel}>
                            <Text style={styles.optionLabelText}>{['A', 'B', 'C', 'D'][index]}</Text>
                        </View>
                        <Text style={styles.optionText}>{opt}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Result Modal */}
            <Modal
                visible={showResultModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowResultModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Analysis Result</Text>
                        <Text style={styles.modalSubtitle}>Top 3 Probabilities</Text>

                        {results.map((res, idx) => (
                            <TouchableOpacity
                                key={idx}
                                style={styles.resultItem}
                                onPress={() => selectMBTI(res.mbti)}
                            >
                                <View style={styles.resultRow}>
                                    <Text style={styles.rankText}>#{idx + 1}</Text>
                                    <Text style={styles.mbtiText}>{res.mbti}</Text>
                                    <View style={styles.probBadge}>
                                        <Text style={styles.probText}>{(res.prob * 100).toFixed(1)}%</Text>
                                    </View>
                                </View>
                                <Text style={styles.tapText}>Tap to use</Text>
                            </TouchableOpacity>
                        ))}

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setShowResultModal(false)}
                        >
                            <Text style={styles.closeButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FC',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    progressText: {
        fontSize: 14,
        color: '#718096',
        fontWeight: '600',
    },
    questionContainer: {
        marginBottom: 40,
    },
    questionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#2D3748',
        marginBottom: 12,
    },
    questionDesc: {
        fontSize: 16,
        color: '#4A5568',
        lineHeight: 24,
    },
    optionsContainer: {
        flex: 1,
    },
    optionButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    optionLabel: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#EDF2F7',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    optionLabelText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4A5568',
    },
    optionText: {
        fontSize: 16,
        color: '#2D3748',
        flex: 1,
        lineHeight: 22,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 24,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2D3748',
        textAlign: 'center',
        marginBottom: 8,
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#718096',
        textAlign: 'center',
        marginBottom: 24,
    },
    resultItem: {
        backgroundColor: '#F7FAFC',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    resultRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    rankText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#CBD5E0',
        width: 30,
    },
    mbtiText: {
        fontSize: 20,
        fontWeight: '800',
        color: '#2D3748',
        flex: 1,
    },
    probBadge: {
        backgroundColor: '#C6F6D5',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    probText: {
        color: '#22543D',
        fontWeight: 'bold',
        fontSize: 14,
    },
    tapText: {
        fontSize: 12,
        color: '#718096',
        alignSelf: 'flex-end',
        marginTop: 4,
    },
    closeButton: {
        marginTop: 12,
        padding: 16,
        alignItems: 'center',
    },
    closeButtonText: {
        color: '#718096',
        fontSize: 16,
        fontWeight: '600',
    },
});
