import { StyleSheet } from 'react-native'


const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: 'rgba(255, 255, 255, 1)',
    borderRadius: 9,
    height: "91%",
  },
  textInput: {
    padding: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    marginVertical: 5
  },
  googlePlacesContainer: {
    width: "94%",
    position: "absolute",
    backgroundColor: "white",
    padding: 15,
    left: "3%",
    top: 18,

    borderColor: "rgba(0, 0, 0, 0.1)",
    borderWidth: 1,
    borderRadius: 9
  },
  googlePlacesContainerSecond: {
    width: "94%",
    position: "absolute",
    left: "3%",
    top: 81,
    backgroundColor: "white",
    padding: 15,

    borderColor: "rgba(0, 0, 0, 0.1)",
    borderWidth: 1,
    borderRadius: 9
  },
  googlePlacesTextInputContainer: {
    backgroundColor: 'white',
    color: "blue"
  },
  googlePlacesTextInput: {
    backgroundColor: 'white',
    color: "black"
  },
  googlePlacesListView: {
    position: "absolute",
    top: 123,
    height: 400,
    color: "blue",
    padding: 9
  },
  googlePlacesListViewTwo: {
    position: "absolute",
    width: "94%",
    top: 60,
    padding: 9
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
    marginRight: 15,
  },
  locationText: {

  },
})

export default styles