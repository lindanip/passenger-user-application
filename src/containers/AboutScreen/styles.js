import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  screen: {
    width: "100%",
    height: "100%",
    backgroundColor: "rgb(247, 127, 0)"
  },

  container: {
    width: "100%",
    height: "90%",
    paddingHorizontal: "6%",

    borderRadius: 12,
    backgroundColor: "white",
  },
  
  list_item: {
    paddingVertical: 24,

    flexDirection: 'row',
    alignItems: 'center',
    
    borderRadius: 9,
  },

  list_item__icon: {
    color: "rgb(247, 127, 0)"
  },
  
  list_item__text: {
    marginLeft: 12,
    fontWeight: 600,
  }
})

export default styles