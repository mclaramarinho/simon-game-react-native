import SimonPattern from "@/components/simon-pattern";
import { Routes } from "@/constants/routes";
import { navigate } from "expo-router/build/global-state/routing";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StartScreen() {
  // return <View style={{ flex: 1, flexDirection: 'column' }}>
  //   <View style={{ flex: 1, flexDirection: 'row' }}>
  //     <TouchableOpacity style={{ flex: 1, backgroundColor: 'red' }} onPress={() => console.log("tapped red")} />
  //     <TouchableOpacity style={{ flex: 1, backgroundColor: 'blue' }} onPress={() => console.log("tapped blue")} />
  //   </View>
  //   <View style={{ flex: 1, flexDirection: 'row' }}>
  //     <TouchableOpacity style={{ flex: 1, backgroundColor: 'green' }} onPress={() => console.log("tapped green")} />
  //     <TouchableOpacity style={{ flex: 1, backgroundColor: 'yellow' }} onPress={() => console.log("tapped yellow")} />
  //   </View>
  // </View>

  return <View style={{ flex: 1 }}>
    <SimonPattern shineTileIndex={null} interactive onTapTile={(tileIndex) => console.log(`tapped tile ${tileIndex}`)}></SimonPattern>

    <View style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <TouchableOpacity
        onPress={() => navigate(Routes.game)}
        style={styles.startButton}>
        <Text style={styles.startButtonText}
        >START GAME</Text>
      </TouchableOpacity>
    </View>
  </View>
}

const styles = StyleSheet.create({
  startButton: {
    padding: 25,
    backgroundColor: '#F4F4F4',
    borderRadius: 8,
    alignItems: 'center'
  },
  startButtonText: {
    color: 'black',
    fontWeight: 'bold',
    fontFamily: 'Roboto',
    letterSpacing: 1,
    fontSize: 25
  }
});