import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    // margin: 12,
    backgroundColor: 'rgb(0, 48, 73)',
    width: "100%",
    height: "100%"
  },
  headingContainer: {
    margin: 36,
    alignItems: "center"
  },
  h1: {
    fontSize: 36,
    color: "rgba(255, 255, 255, 0.9)"
  },
  formContainer: {
    margin: 36,
    // borderColor: "rgb(255, 0, 0)",
    // borderWidth: 1
  },
  formTextInput: {
    width: "98%",
    height: 45,
    margin: "1%",
    marginBottom: 12, 
    // borderColor: ,
    borderBottomColor: "rgb(255, 255, 255)",
    borderBottomWidth: 1,
    color: "rgba(255, 255, 255, 0.9)",
    padding: 12
  },
  formButton: {
    width: "98%",
    margin: "1%",
    height: 45,
    // borderColor: "rgb(0, 0, 0)",
    // borderWidth: 1,
    borderRadius: 9,
    backgroundColor: "rgb(255, 0, 0)",
    display: "flex",
    justifyContent:"center",
    alignItems: "center"
  },
  formButtonText: {
    color: "white"
  },
  formLinksContainer:{
    margin: 9,
    alignItems: "center"
  },
  formLinksButton: {
    margin: 6
  },
  formLinksText: {
    color: "white"
  }
});

export default styles;