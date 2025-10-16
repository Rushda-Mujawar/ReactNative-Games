import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import AnimatedButton from './AnimatedButton';
import ConfettiCannon from 'react-native-confetti-cannon';

const choices = ['Rock', 'Paper', 'Scissors'];

export default function RPSGame({ goHome }) {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('');
  const [score, setScore] = useState({ player: 0, computer: 0, draw: 0 });
  const [showConfetti, setShowConfetti] = useState(false);

  const play = (choice) => {
    const comp = choices[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(comp);

    let res = '';
    if (choice === comp) {
      res = 'Draw';
      setScore(prev => ({ ...prev, draw: prev.draw + 1 }));
    } else if (
      (choice === 'Rock' && comp === 'Scissors') ||
      (choice === 'Paper' && comp === 'Rock') ||
      (choice === 'Scissors' && comp === 'Paper')
    ) {
      res = 'You Win!';
      setScore(prev => ({ ...prev, player: prev.player + 1 }));
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    } else {
      res = 'Computer Wins!';
      setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
    }
    setResult(res);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult('');
    setScore({ player: 0, computer: 0, draw: 0 });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rock Paper Scissors</Text>
      <Text style={styles.subtitle}>Choose your move:</Text>

      <View style={styles.choices}>
        {choices.map((c, idx) => (
          <AnimatedButton
            key={idx}
            text={c}
            onPress={() => play(c)}
            style={styles.button}
            textStyle={styles.buttonText}
          />
        ))}
      </View>

      {result ? (
        <Text style={styles.result}>
          You: {playerChoice} | Computer: {computerChoice} {'\n'}
          {result}
        </Text>
      ) : null}

      <Text style={styles.scoreboard}>
        Score - Player: {score.player} | Computer: {score.computer} | Draw: {score.draw}
      </Text>

      <AnimatedButton text="Reset Game" onPress={resetGame} style={styles.resetBtn} textStyle={styles.buttonText} />
      <AnimatedButton text="Back to Home" onPress={goHome} style={styles.homeBtn} textStyle={styles.homeText} />

      {showConfetti && <ConfettiCannon count={100} origin={{ x: -10, y: 0 }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#dfe794ff', padding:20 },
  title:{ fontSize:32, fontWeight:'bold', marginBottom:10 },
  subtitle:{ fontSize:18, marginBottom:20 },
  choices:{ flexDirection:'row', justifyContent:'space-around', width:'100%', marginBottom:20 },
  button:{ backgroundColor:'#474b0cff', padding:15, borderRadius:8, marginHorizontal:5 },
  buttonText:{ color:'#fff', fontSize:16, fontWeight:'bold', textAlign:'center' },
  result:{ fontSize:20, fontWeight:'bold', marginVertical:10, textAlign:'center' },
  scoreboard:{ fontSize:16, marginBottom:20 },
  resetBtn:{ backgroundColor:'#8583eeff', padding:15, borderRadius:8, width:'60%', marginBottom:10 },
  homeBtn:{ backgroundColor:'#775fe0ff', padding:15, borderRadius:8, width:'60%' },
  homeText:{ color:'#fff', textAlign:'center', fontSize:16 }
});
