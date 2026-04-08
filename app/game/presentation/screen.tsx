import ModalWidget from "@/components/modal-widget";
import SimonPattern from "@/components/simon-pattern";
import { Routes } from "@/constants/routes";
import { Err } from "@/utils/base/result";
import { useDeps } from "@/utils/hooks/use-deps";
import { Button } from "@react-navigation/elements";
import { navigate } from "expo-router/build/global-state/routing";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";


export default function GameScreen() {
  const INITIAL_NUMBER = getRandomTile();
  const TILE_SHINE_DELAY = 500;
  const BETWEEN_TILES_DELAY = 250;

  const [sequence, setSequence] = useState<number[]>([INITIAL_NUMBER]);
  const [newItemInSequence, setNewItemInSequence] = useState<number | null>(INITIAL_NUMBER);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);
  const [currentShineIndex, setCurrentShineIndex] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [highestScore, setHighestScoreState] = useState<number>(0);

  const { highestScoreClient, setHighScoreUseCase } = useDeps();

  useEffect(() => {
    // Load highest score on mount
    highestScoreClient.get().then(score => setHighestScoreState(score));
  }, [0]);

  useEffect(() => {
    if (!isPlayingSequence && newItemInSequence !== null) playSequence();
  }, [newItemInSequence]);

  useEffect(() => {
    const lastPlayerMoveIndex = playerSequence.length - 1;
    if (playerSequence[lastPlayerMoveIndex] !== sequence[lastPlayerMoveIndex]) {
      handleGameOver();
    } else if (playerSequence.length === sequence.length) {
      addNewItemToSequence(true);
    }
  }, [playerSequence]);

  function handleGameOver() {
    setHighScoreUseCase.execute(sequence.length - 1)
      .then(result => {
        if (result instanceof Err) {
          console.error("Failed to set high score:", result.error);
        } else {
          highestScoreClient.get().then(score => setHighestScoreState(score));
        }
      })
      .finally(() => setGameOver(true));
  }

  async function playSequence() {
    setIsPlayingSequence(true);
    setCurrentShineIndex(null);
    setCurrentShineIndex(newItemInSequence);
    await new Promise(resolve => setTimeout(resolve, TILE_SHINE_DELAY));
    setCurrentShineIndex(null);
    await new Promise(resolve => setTimeout(resolve, BETWEEN_TILES_DELAY));
    setIsPlayingSequence(false);
  }

  function addNewItemToSequence(delay: boolean) {
    setNewItemInSequence(null);
    new Promise(resolve => setTimeout(resolve, delay ? BETWEEN_TILES_DELAY : 0))
      .then(() => {
        const newTile = getRandomTile();
        setSequence([...sequence, newTile]);
        setNewItemInSequence(newTile);
        setPlayerSequence([]);
      });
  }

  function onPressGameOverButton() {
    setGameOver(false);
    navigate(Routes.home);
  }

  function getRandomTile() {
    return Math.floor(Math.random() * 4);
  }

  function computePlay(tile: number) {
    if (isPlayingSequence || gameOver) return;
    setPlayerSequence([...playerSequence, tile]);
  }

  return <View style={{ flex: 1 }}>
    <SimonPattern
      interactive={!isPlayingSequence && !gameOver}
      shineTileIndex={currentShineIndex}
      onTapTile={computePlay} />

    <ModalWidget visible={gameOver}>
      <Text style={modalStyles.title}>GAME OVER!</Text>
      <Text style={modalStyles.score}>Your score: {sequence.length - 1}</Text>
      <Text style={modalStyles.highestScore}>Highest Score: {highestScore}</Text>
      <Button
        onPressIn={onPressGameOverButton}
        style={modalStyles.button}>
        {"I'm a loser"}
      </Button>
    </ModalWidget>
  </View>;
}

const modalStyles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20
  },
  score: {
    fontSize: 18,
    marginBottom: 10
  },
  highestScore: {
    fontSize: 16,
    marginBottom: 20,
    color: '#666'
  },
  button: {
    marginTop: 10
  }
});