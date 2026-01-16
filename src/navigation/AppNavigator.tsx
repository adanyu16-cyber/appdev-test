import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import InputScreen from '../screens/InputScreen';
import ResultScreen from '../screens/ResultScreen';
import QuizScreen from '../screens/QuizScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Input">
                <Stack.Screen name="Input" component={InputScreen} options={{ title: 'New Context' }} />
                <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Decision' }} />
                <Stack.Screen name="Quiz" component={QuizScreen} options={{ title: 'Guess MBTI' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
