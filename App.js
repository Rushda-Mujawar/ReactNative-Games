import React, { useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';


import AnimatedButton from './AnimatedButton';
import TicTacToe from './TicTacToe';
import RPSGame from './RPSGame';
import NumberGuess from './NumberGuess';
import TapSpeed from './TapSpeed';
import MemoryGame from './MemoryGame';

export default function App() {
  const [screen, setScreen] = useState('home');

  const renderScreen = () => {
    switch (screen) {
      case 'tictactoe': return <TicTacToe goHome={() => setScreen('home')} />;
      case 'rps': return <RPSGame goHome={() => setScreen('home')} />;
      case 'numberguess': return <NumberGuess goHome={() => setScreen('home')} />;
      case 'tapspeed': return <TapSpeed goHome={() => setScreen('home')} />;
      case 'memorygame': return <MemoryGame goHome={() => setScreen('home')} />;
      default:
        return (
          <LinearGradient colors={['#502f74ff', '#a33456ff']} style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={styles.container}>
              <Text style={styles.title}>🎮 Mini Games Hub 🎮</Text>

              {[
                { name: 'Tic Tac Toe', screen: 'tictactoe' },
                { name: 'Rock Paper Scissors', screen: 'rps' },
                { name: 'Number Guessing', screen: 'numberguess' },
                { name: 'Tap Speed Challenge', screen: 'tapspeed' },
                { name: 'Memory Game', screen: 'memorygame' },
              ].map((game, idx) => (
                <AnimatedButton
                  key={idx}
                  text={game.name}
                  onPress={() => setScreen(game.screen)}
                  style={styles.button}
                  textStyle={styles.buttonText}
                />
              ))}
            </ScrollView>
          </LinearGradient>
        );
    }
  };

  return renderScreen();
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 50 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#d5c0e6ff', marginBottom: 40, textAlign:'center' },
  button: { backgroundColor: '#d5c0e6ff', padding: 20, borderRadius: 12, marginVertical: 12, width: '80%' },
  buttonText: { color: '#0f0f0fff', fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
});
