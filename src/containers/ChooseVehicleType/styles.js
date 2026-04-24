import { StyleSheet } from 'react-native'


const styles = StyleSheet.create({

  confirmTrip: {
    width: "94%",
    height: "60%",
    margin: "3%",

    position: "absolute",
    bottom: '0%',
    display: "flex",
    justifyContent: "space-between",

    backgroundColor: "rgb(247, 127, 0)",
    borderRadius: 9,

  },

  tripConfirm__infoContainer: {
    margin: 18,
  },

  tripConfirm__smallHeading: {
    fontSize: 12,
    fontWeight: "500",

    color: "rgb(243, 243, 243)",
  },

  tripConfirm__locationText: {
    fontSize: 18,
    fontWeight: "600",
    color: "rgb(243, 243, 243)"
  },

  tripConfirm__priceText: {
    fontSize: 16,
    fontWeight: "600",

    color: "rgb(243, 243, 243)"
  },

  trip_confirm__button: {
    padding: 21,

    backgroundColor: "black",
    borderRadius: 9,
  },
  tripConfirm__buttonText: {
    color: "rgb(243, 243, 243)",
    textAlign: "center"
  }
})

export default styles