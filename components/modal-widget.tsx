import { Modal, StyleSheet, View } from "react-native";

export interface ModalWidgetProps {
  children: React.ReactNode;
  visible: boolean;
}

export default function ModalWidget(props: ModalWidgetProps) {
  return <Modal
    animationType="slide"
    transparent={true}
    visible={props.visible}>
    <View style={styles.centeredView}>
      <View style={styles.modalView}>
        {props.children}
      </View>
    </View>
  </Modal>;
}


const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: '#F4F4F4',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
