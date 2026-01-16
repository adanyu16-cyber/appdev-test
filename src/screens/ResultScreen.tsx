import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { DecisionResponse } from '../constants/types';

export default function ResultScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const result = route.params?.result as DecisionResponse;

    if (!result) {
        return (
            <View style={styles.centerContainer}>
                <Text>No result data found.</Text>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={{ color: 'blue' }}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const getRiskColor = (level: string) => {
        switch (level) {
            case 'LOW': return '#48BB78'; // Green
            case 'MEDIUM': return '#ECC94B'; // Yellow/Orange
            case 'HIGH': return '#F56565'; // Red
            case 'CRITICAL': return '#9B2C2C'; // Dark Red
            default: return '#A0AEC0';
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>

            {/* Header Badge */}
            <View style={styles.header}>
                <View style={[styles.badge, { backgroundColor: getRiskColor(result.risk_level) }]}>
                    <Text style={styles.badgeText}>Risk Level: {result.risk_level}</Text>
                </View>
            </View>

            {/* Psychology Section */}
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Psychological Interpretation</Text>
                <Text style={styles.bodyText}>{result.psychological_interpretation}</Text>
            </View>

            {/* Recommended Actions */}
            <View style={styles.card}>
                <Text style={[styles.sectionTitle, { color: '#38A169' }]}>Recommended Actions</Text>
                {result.recommended_actions.map((action, index) => (
                    <View key={index} style={styles.listItem}>
                        <Text style={styles.bulletPoint}>•</Text>
                        <Text style={styles.listText}>{action}</Text>
                    </View>
                ))}
            </View>

            {/* Avoid Actions */}
            <View style={[styles.card, { borderLeftColor: '#F56565', borderLeftWidth: 4 }]}>
                <Text style={[styles.sectionTitle, { color: '#E53E3E' }]}>Avoid Actions</Text>
                {result.avoid_actions.map((action, index) => (
                    <View key={index} style={styles.listItem}>
                        <Text style={[styles.bulletPoint, { color: '#E53E3E' }]}>✕</Text>
                        <Text style={styles.listText}>{action}</Text>
                    </View>
                ))}
            </View>

            <TouchableOpacity
                style={styles.newAnalysisButton}
                onPress={() => navigation.navigate('Input')}
            >
                <Text style={styles.buttonText}>New Analysis</Text>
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
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
    },
    badge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    badgeText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
        letterSpacing: 0.5,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 20,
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
        color: '#2D3748',
        marginBottom: 12,
    },
    bodyText: {
        fontSize: 16,
        color: '#4A5568',
        lineHeight: 24,
    },
    listItem: {
        flexDirection: 'row',
        marginBottom: 12,
        alignItems: 'flex-start',
    },
    bulletPoint: {
        fontSize: 18,
        color: '#38A169',
        marginRight: 10,
        lineHeight: 22,
    },
    listText: {
        fontSize: 16,
        color: '#4A5568',
        lineHeight: 22,
        flex: 1,
    },
    newAnalysisButton: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#4A5568',
        fontSize: 16,
        fontWeight: '600',
    },
});
