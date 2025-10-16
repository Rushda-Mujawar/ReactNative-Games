import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import AnimatedButton from './AnimatedButton';
import ConfettiCannon from 'react-native-confetti-cannon';

export default function NumberGuess({ goHome }) {
  const [number, setNumber] = useState('');
  const [target, setTarget] = useState(Math.floor(Math.random() * 100) + 1);
  const [highScore, setHighScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const guessNumber = () => {
    const guess = parseInt(number);
    if (isNaN(guess)) return Alert.alert('Error', 'Enter a valid number!');
    setAttempts(attempts + 1);

    if (guess === target) {
      Alert.alert('Congrats!', `You guessed it! Number was ${target}`);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
      if (highScore === 0 || attempts + 1 < highScore) setHighScore(attempts + 1);
      resetGame();
    } else if (guess < target) {
      Alert.alert('Try Again', 'Go higher!');
    } else {
      Alert.alert('Try Again', 'Go lower!');
    }
    setNumber('');
  };

  const resetGame = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setAttempts(0);
    setNumber('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Number Guessing Game</Text>
      <Text style={styles.subtitle}>Guess a number between 1 and 100</Text>

      <TextInput
        value={number}
        onChangeText={setNumber}
        keyboardType="numeric"
        placeholder="Enter your guess"
        style={styles.input}
      />

      <AnimatedButton text="Guess" onPress={guessNumber} style={styles.button} textStyle={styles.buttonText} />
      <Text style={styles.score}>Best Attempt: {highScore || '-'}</Text>
      <AnimatedButton text="Back to Home" onPress={goHome} style={styles.homeBtn} textStyle={styles.homeText} />

      {showConfetti && <ConfettiCannon count={100} origin={{ x: -10, y: 0 }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#a03e3eff', padding:20 },
  title:{ fontSize:32, fontWeight:'bold', marginBottom:10 ,color:'#fff'},
  subtitle:{ fontSize:18, marginBottom:20 ,color:'#fff'},
  input:{ borderWidth:1, borderColor:'#f5f7f8ff', width:'80%', padding:10, fontSize:18, marginBottom:20, borderRadius:8 },
  button:{ backgroundColor:'#f88484ff', padding:15, borderRadius:8, width:'60%', marginBottom:10 },
  buttonText:{ color:'#fff', fontSize:18, textAlign:'center' },
  score:{ fontSize:18, marginVertical:10 ,color:'#fff'},
  homeBtn:{ backgroundColor:'#62b4f8ff', padding:15, borderRadius:8, width:'60%' },
  homeText:{ color:'#fff', fontSize:16, textAlign:'center' },
});
