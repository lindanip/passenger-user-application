import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  confirmTrip: {
    width: "94%",
    height: "36%",
    margin: "3%",

    position: "absolute",
    bottom: '0%',
    display: "flex",
    justifyContent: "space-between",

    backgroundColor: "rgb(247, 127, 0)",
    borderRadius: 9,

  },

  showDriverArriving: {
    width: "94%",
    height: "80%",
    margin: "3%",

    position: "absolute",
    bottom: '0%',
    display: "flex",
    justifyContent: "space-between",

    backgroundColor: "rgb(247, 127, 0)",
    borderRadius: 9,

  },

  driver_info__container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center"
  },

  image: {
    height: 60,
    width: 60,
    margin: 12,

    resizeMode: 'cover',
    borderRadius: 100,
  },

  tripConfirm__infoContainer: {
    margin: 18,
  },

  contact_driver__container: {
    marginLeft: 18,
    display: "flex",
    flexDirection: "row",
  },

  contact_driver__button: {
    padding: 6
  },

  tripConfirm__smallHeading: {
    fontSize: 12,
    fontWeight: "500",

    color: "black",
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
});

export default styles;