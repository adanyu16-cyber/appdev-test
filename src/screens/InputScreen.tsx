import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    ActivityIndicator,
    Alert
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Slider from '@react-native-community/slider';

import { MBTI_TYPES, ZODIAC_SIGNS, RELATIONSHIP_STAGES } from '../constants/data';
import { DecisionRequest, MBTIType, ZodiacSign, RelationshipStage } from '../constants/types';
import { analyzeBehavior } from '../services/aiService';

export default function InputScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();

    // Auto-fill MBTI from Quiz
    React.useEffect(() => {
        if (route.params?.mbti) {
            setMbti(route.params.mbti);
        }
    }, [route.params?.mbti]);

    // Form State
    const [mbti, setMbti] = useState<MBTIType>(MBTI_TYPES[0]);
    const [zodiac, setZodiac] = useState<ZodiacSign>(ZODIAC_SIGNS[0]);
    const [birthdate, setBirthdate] = useState<Date>(new Date(1995, 0, 1));
    const [stage, setStage] = useState<RelationshipStage>('STRANGER');
    const [intensity, setIntensity] = useState<number>(2);
    const [loading, setLoading] = useState(false);

    // Date Picker State
    const [showDatePicker, setShowDatePicker] = useState(false);

    const handleDateChange = (event: any, selectedDate?: Date) => {
        setShowDatePicker(false);
        if (selectedDate) {
            setBirthdate(selectedDate);
        }
    };

    const handleAnalyze = async () => {
        setLoading(true);
        const requestData: DecisionRequest = {
            target: { mbti, zodiac, birthdate },
            relationship_stage: stage,
            intensity,
        };

        try {
            const result = await analyzeBehavior(requestData);
            navigation.navigate('Result', { result });
        } catch (error) {
            Alert.alert("Error", "Failed to analyze. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getIntensityLabel = (val: number) => {
        switch (val) {
            case 1: return 'Passive Observation (被動觀察)';
            case 2: return 'Light Probing (輕微試探)';
            case 3: return 'Clear Signal (明確示好)';
            case 4: return 'High Risk (高風險行動)';
            default: return '';
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.headerTitle}>Establish Persona</Text>
            <Text style={styles.subtitle}>Define the target and context</Text>

            {/* Target Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Target Persona</Text>

                <View style={styles.inputGroup}>
                    <View style={styles.labelRow}>
                        <Text style={styles.label}>MBTI</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Quiz')}>
                            <Text style={styles.linkText}>Don't know?</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={mbti}
                            onValueChange={(itemValue) => setMbti(itemValue)}
                            style={styles.picker}
                        >
                            {MBTI_TYPES.map((t) => (
                                <Picker.Item key={t} label={t} value={t} />
                            ))}
                        </Picker>
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Zodiac</Text>
                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={zodiac}
                            onValueChange={(itemValue) => setZodiac(itemValue)}
                            style={styles.picker}
                        >
                            {ZODIAC_SIGNS.map((t) => (
                                <Picker.Item key={t} label={t} value={t} />
                            ))}
                        </Picker>
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Birthdate</Text>
                    <TouchableOpacity
                        style={styles.dateButton}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={styles.dateText}>{birthdate.toISOString().split('T')[0]}</Text>
                    </TouchableOpacity>
                    {showDatePicker && (
                        <DateTimePicker
                            value={birthdate}
                            mode="date"
                            display="default"
                            onChange={handleDateChange}
                            maximumDate={new Date()}
                        />
                    )}
                </View>
            </View>

            {/* Context Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Context & Strategy</Text>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Relationship Stage</Text>
                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={stage}
                            onValueChange={(itemValue) => setStage(itemValue)}
                            style={styles.picker}
                        >
                            {RELATIONSHIP_STAGES.map((s) => (
                                <Picker.Item key={s.value} label={s.label} value={s.value} />
                            ))}
                        </Picker>
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Intensity: {intensity}</Text>
                    <Text style={styles.helperText}>{getIntensityLabel(intensity)}</Text>
                    <Slider
                        style={{ width: '100%', height: 40 }}
                        minimumValue={1}
                        maximumValue={4}
                        step={1}
                        value={intensity}
                        onValueChange={setIntensity}
                        minimumTrackTintColor="#6C63FF"
                        maximumTrackTintColor="#d3d3d3"
                        thumbTintColor="#6C63FF"
                    />
                </View>
            </View>

            <TouchableOpacity
                style={[styles.analyzeButton, loading && styles.analyzeButtonDisabled]}
                onPress={handleAnalyze}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.analyzeButtonText}>ANALYZE DECISION</Text>
                )}
            </TouchableOpacity>

            <View style={{ height: 40 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#F7F9FC',
        flexGrow: 1,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#2D3748',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 14,
        color: '#718096',
        marginBottom: 24,
    },
    section: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#4A5568',
        marginBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#EDF2F7',
        paddingBottom: 8,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#718096',
        marginBottom: 8,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    linkText: {
        fontSize: 14,
        color: '#6C63FF',
        fontWeight: '600',
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#FAFAFA',
    },
    picker: {
        height: 50,
        width: '100%',
    },
    dateButton: {
        padding: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 8,
        backgroundColor: '#FAFAFA',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 16,
        color: '#2D3748',
    },
    helperText: {
        fontSize: 12,
        color: '#6C63FF',
        marginBottom: 8,
        fontWeight: '500',
    },
    analyzeButton: {
        backgroundColor: '#6C63FF',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#6C63FF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 4,
    },
    analyzeButtonDisabled: {
        opacity: 0.7,
    },
    analyzeButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
});
