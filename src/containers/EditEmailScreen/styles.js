import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    // margin: 12,
    backgroundColor: 'rgb(0, 48, 73)',
    width: "100%",
    height: "100%"
  },
  headingContainer: {
    margin: 9,
    alignItems: "center"
  },
  heading: {
    fontSize: 24
  },
  formContainer: {
    margin: "3%",
    borderColor: "rgb(255, 255, 25)",
  },
  formTextInput: {
    width: "98%",
    height: 45,
    margin: "1%",
    marginBottom: 12, 
    borderColor: "rgba(0, 0, 0, 0.2)",
    borderWidth: 1,
    borderRadius: 9,
    padding: 12
  },
  formButton: {
    width: "98%",
    margin: "1%",
    height: 45,
    borderRadius: 9,
    backgroundColor: "rgb(0, 0, 0)",
    display: "flex",
    justifyContent:"center",
    alignItems: "center"
  },
  formButtonText: {
    color: "white"
  },
});

export default styles;