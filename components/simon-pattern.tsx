import { TouchableOpacity, View } from "react-native";

export interface SimonPatternProps {
  interactive: boolean;
  onTapTile: (tileIndex: number) => void;
  shineTileIndex: number | null;
}

export default function SimonPattern(props: SimonPatternProps) {
  if(props.interactive && !props.onTapTile) {
    throw "SimonPattern is interactive but onTapTile is not provided";
  }
  return <View style={{ flex: 1, flexDirection: 'column' }}>
    <View style={{ flex: 1, flexDirection: 'row' }}>
      <TouchableOpacity 
        style={{ flex: 1, backgroundColor: props.shineTileIndex === 0 ? 'pink' : 'red' }} 
        delayPressIn={0}
        disabled={!props.interactive}
        onPress={() => props.interactive && props.onTapTile(0)} />
      <TouchableOpacity 
        style={{ flex: 1, backgroundColor: props.shineTileIndex === 1 ? 'lightblue' : 'blue' }} 
        delayPressIn={0}
        onPress={() => props.interactive && props.onTapTile(1)} />
    </View>
    <View style={{ flex: 1, flexDirection: 'row' }}>
      <TouchableOpacity 
        style={{ flex: 1, backgroundColor: props.shineTileIndex === 2 ? 'lightgreen' : 'green' }} 
        delayPressIn={0}
        onPress={() => props.interactive && props.onTapTile(2)} />
      <TouchableOpacity 
        style={{ flex: 1, backgroundColor: props.shineTileIndex === 3 ? 'lightyellow' : 'yellow' }} 
        delayPressIn={0}
        onPress={() => props.interactive && props.onTapTile(3)} />
    </View>
  </View>;
}