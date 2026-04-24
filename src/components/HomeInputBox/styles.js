import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 10,
    right: 10,
  },

  destination__searchButton: {
    margin: 12,
    padding: 15,

    display: 'flex',
    flexDirection: 'row',
    alignItems: "center",

    borderRadius: 9,
    
    backgroundColor: "black"
  },
  
  buttonText: {
    marginLeft: 12,
    color: "white"
  }
})

export default styles