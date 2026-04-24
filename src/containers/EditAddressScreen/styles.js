import { StyleSheet } from 'react-native'


const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: 'rgba(255, 255, 255, 1)',
    borderRadius: 9,
    height: "91%",
  },
  googlePlacesContainer: {
    width: "94%",
    // backgroundColor: "rgb(230, 230, 230)",
    borderRadius: 9,
    padding: 15,
    margin: "3%",
    height: "80%",
  },
  googlePlacesListView: {
    height: 420,
    marginTop: 15,

  },
  confirmButton: {
    backgroundColor:"black",
    borderRadius: 12,
    padding: 18,
    margin: 21,
    alignItems: "center"
  },
  confirmButtonText: {
    color: "white"
  },




  //
  textInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  googlePlacesTextInputContainer: {
    backgroundColor: 'white',
    color: "blue"
  },
  googlePlacesTextInput: {
    backgroundColor: 'white',
    color: "black"
  },

  googlePlacesRow: {
    backgroundColor: 'white',
    color: "orange"
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  iconContainer: {
    padding: 5,
    marginRight: 6,
  },

})

export default styles