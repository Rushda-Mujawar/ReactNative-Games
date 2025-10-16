import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnimatedButton from './AnimatedButton';
import ConfettiCannon from 'react-native-confetti-cannon';

export default function TapSpeed({ goHome }) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [gameActive, setGameActive] = useState(false);
  const [bestScore, setBestScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    let timer;
    if (gameActive && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && gameActive) {
      setGameActive(false);
      if(score > bestScore) { setBestScore(score); setShowConfetti(true); setTimeout(()=>setShowConfetti(false),2000);}
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameActive]);

  const startGame = () => { setScore(0); setTimeLeft(10); setGameActive(true); };
  const incrementScore = () => { if(gameActive) setScore(score+1); };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tap Speed Challenge</Text>
      <Text style={styles.subtitle}>Time Left: {timeLeft} sec</Text>
      <Text style={styles.subtitle}>Score: {score} | Best: {bestScore}</Text>

      <AnimatedButton text="TAP!" onPress={incrementScore} style={styles.tapButton} textStyle={styles.tapText} />

      {!gameActive && <AnimatedButton text="Start Game" onPress={startGame} style={styles.startBtn} textStyle={styles.buttonText} />}
      <AnimatedButton text="Back to Home" onPress={goHome} style={styles.homeBtn} textStyle={styles.homeText} />

      {showConfetti && <ConfettiCannon count={100} origin={{ x:-10, y:0 }}/>}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#ddc0d3ff', padding:20 },
  title:{ fontSize:32, fontWeight:'bold', marginBottom:20 },
  subtitle:{ fontSize:20, marginBottom:10 },
  tapButton:{ backgroundColor:'#ac759aff', padding:40, borderRadius:10, marginVertical:20 },
  tapText:{ fontSize:28, color:'#fff', fontWeight:'bold', textAlign:'center' },
  startBtn:{ backgroundColor:'#608861ff', padding:15, borderRadius:8, width:'60%', marginBottom:10 },
  buttonText:{ color:'#fff', fontSize:18, textAlign:'center' },
  homeBtn:{ backgroundColor:'#207c56ff', padding:15, borderRadius:8, width:'60%' },
  homeText:{ color:'#fff', fontSize:16, textAlign:'center' },
});
