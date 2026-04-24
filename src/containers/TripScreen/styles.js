import { StyleSheet } from 'react-native'


const styles = StyleSheet.create({
  trip__scroll__container: {
    boxSizing: 'border-box',
    height: '91%',
    flexDirection: "column",
  },

  trip__heading__1: {
    fontSize: 24,
    margin: "3%",
    color: 'black'
  },

  trip__heading__2: {
    fontSize: 24,
    margin: "3%",
    color: "black"
  },

  trip__details__container: {
    backgroundColor: "white",
    borderRadius: 9,
    margin: "3%"
  },

  trip__details__text__flex: {
    marginRight: "3%",
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  trip__p: {
    marginLeft: 12,
    marginBottom: 9
  },
  trip__profile__image: {
    margin: 15,
    height: 45,
    width: 45,
    resizeMode: 'contain',
    borderRadius: 100
  },
  trip__button: {
    margin: "3%",
    padding: 15,
    backgroundColor: 'rgb(247, 127, 0)',
    borderRadius: 9,
    alignItems: "center"
  }
})

export default styles