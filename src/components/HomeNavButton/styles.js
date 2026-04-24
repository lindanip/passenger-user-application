import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  container: {
    width: 20,
    padding: 30,

    position: "absolute",
    top: 54,
    left: 18, // todo must be exact with the search box
    zIndex: 1,
  },
  menuButton: {
    width: 38,
    height: 38,

    position: "absolute",
    
    backgroundColor: 'black',
    borderRadius: 50,
  },
  menuIcon: {
    position: "absolute",
    top: 7,
    left: 7,
    
    color: "white"
  }
})

export default styles