import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';

export default function TicTacToe({ goHome }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [wins, setWins] = useState({ X:0, O:0, Draw:0 });

  useEffect(() => {
    if (!isPlayerTurn && !winner) {
      const bestMoveIndex = getBestMove(board);
      const newBoard = board.slice();
      newBoard[bestMoveIndex] = 'O';
      setBoard(newBoard);
      setIsPlayerTurn(true);

      const win = calculateWinner(newBoard);
      if (win) setWinner(win);
      else if (!newBoard.includes(null)) setWinner('Draw');
    }
  }, [isPlayerTurn]);

  const handlePress = (index) => {
    if (board[index] || winner) return;
    const newBoard = board.slice();
    newBoard[index] = 'X';
    setBoard(newBoard);
    setIsPlayerTurn(false);

    const win = calculateWinner(newBoard);
    if (win) setWinner(win);
    else if (!newBoard.includes(null)) setWinner('Draw');
  };

  const handleReset = () => {
    if(winner){
      setWins(prev=>({...prev, [winner]: prev[winner]+1}));
    }
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsPlayerTurn(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe AI</Text>
      <Text style={styles.subtitle}>{winner ? (winner==='Draw'?'Draw!':`${winner} wins!`) : isPlayerTurn?'Your Turn':'AI Turn'}</Text>
      <Text style={styles.score}>Score: YOU {wins.X} - AI {wins.O} - Draw {wins.Draw}</Text>

      <View style={styles.board}>
        {board.map((cell, index) => (
          <TouchableOpacity key={index} style={styles.cell} onPress={() => handlePress(index)}>
            <Text style={styles.cellText}>{cell}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
        <Text style={styles.resetText}>Reset Game</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.homeButton} onPress={goHome}>
        <Text style={styles.homeText}>Back to Home</Text>
      </TouchableOpacity>

      {winner && winner!=='Draw' && <ConfettiCannon count={100} origin={{ x:-10, y:0 }} />}
    </View>
  );
}

/* ------------------ AI & Helper Functions ------------------ */

function calculateWinner(board){
  const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for(let [a,b,c] of lines) if(board[a]&&board[a]===board[b]&&board[a]===board[c]) return board[a];
  return null;
}

function getBestMove(board){
  let bestScore=-Infinity, move;
  for(let i=0;i<board.length;i++){
    if(board[i]===null){
      board[i]='O';
      let score=minimax(board,0,false);
      board[i]=null;
      if(score>bestScore){ bestScore=score; move=i; }
    }
  }
  return move;
}

function minimax(board, depth, isMaximizing){
  const winner=calculateWinner(board);
  if(winner==='O') return 10-depth;
  if(winner==='X') return depth-10;
  if(!board.includes(null)) return 0;

  if(isMaximizing){
    let maxEval=-Infinity;
    for(let i=0;i<board.length;i++){
      if(board[i]===null){ board[i]='O'; let evalScore=minimax(board,depth+1,false); board[i]=null; maxEval=Math.max(maxEval,evalScore);}
    }
    return maxEval;
  } else{
    let minEval=Infinity;
    for(let i=0;i<board.length;i++){
      if(board[i]===null){ board[i]='X'; let evalScore=minimax(board,depth+1,true); board[i]=null; minEval=Math.min(minEval,evalScore);}
    }
    return minEval;
  }
}

/* ------------------ Styles ------------------ */
const styles=StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#98bdddff', padding:20 },
  title:{ fontSize:36, fontWeight:'bold', marginBottom:10 },
  subtitle:{ fontSize:20, marginBottom:10 },
  score:{ fontSize:18, marginBottom:20 },
  board:{ width:300, height:300, flexDirection:'row', flexWrap:'wrap' },
  cell:{ width:'33.33%', height:'33.33%', borderWidth:1, borderColor:'#153a7eff', justifyContent:'center', alignItems:'center' },
  cellText:{ fontSize:48, fontWeight:'bold' },
  resetButton:{ marginTop:20, backgroundColor:'#1b6981ff', padding:10, borderRadius:8 },
  resetText:{ color:'#fff', fontSize:18 },
  homeButton:{ marginTop:10 },
  homeText:{ color:'#107fb3ff', fontSize:16 },
});
