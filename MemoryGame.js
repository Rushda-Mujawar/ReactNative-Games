import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import AnimatedButton from './AnimatedButton';
import ConfettiCannon from 'react-native-confetti-cannon';

const cardValues = ['🍎','🍌','🍇','🍉','🥝','🍒'];

export default function MemoryGame({ goHome }) {
  const [cards, setCards] = useState(shuffleCards());
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (selected.length === 2) {
      const [first, second] = selected;
      if (cards[first].value === cards[second].value) {
        setMatched([...matched, first, second]);
        setSelected([]);
      } else {
        setTimeout(() => setSelected([]), 1000);
      }
    }
    if (matched.length === cards.length && cards.length > 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  }, [selected, matched]);

  function handleCardPress(index) {
    if (selected.includes(index) || matched.includes(index)) return;
    if (selected.length < 2) setSelected([...selected, index]);
  }

  const resetGame = () => {
    setCards(shuffleCards());
    setSelected([]);
    setMatched([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Memory Game</Text>

      <View style={styles.board}>
        {cards.map((card, idx) => (
          <TouchableOpacity
            key={idx}
            style={[
              styles.card,
              matched.includes(idx) ? styles.matched : null,
            ]}
            onPress={() => handleCardPress(idx)}
          >
            <Text style={styles.cardText}>
              {selected.includes(idx) || matched.includes(idx)
                ? card.value
                : '❓'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <AnimatedButton
        text="Reset Game"
        onPress={resetGame}
        style={styles.resetBtn}
        textStyle={styles.buttonText}
      />
      <AnimatedButton
        text="Back to Home"
        onPress={goHome}
        style={styles.homeBtn}
        textStyle={styles.homeText}
      />

      {showConfetti && <ConfettiCannon count={100} origin={{ x: -10, y: 0 }} />}
    </View>
  );
}

function shuffleCards() {
  let double = [...cardValues, ...cardValues];
  return double.map((value) => ({ value })).sort(() => Math.random() - 0.5);
}

const { width } = Dimensions.get('window');
const CARD_SIZE = width / 4.5; // dynamically fits screen width

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 400,
  },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    margin: 8,
    backgroundColor: '#fa7d92ff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  matched: {
    backgroundColor: '#FFD54F',
  },
  cardText: {
    fontSize: 28,
  },
  resetBtn: {
    backgroundColor: '#daca3cff',
    padding: 15,
    borderRadius: 8,
    width: '60%',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
  homeBtn: {
    backgroundColor: '#51a6ecff',
    padding: 15,
    borderRadius: 8,
    width: '60%',
    marginTop: 10,
  },
  homeText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});
