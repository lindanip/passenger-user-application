import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    width: "100%",
    height: "100%",
    backgroundColor: "rgb(243, 243, 243)"
  },

  container: {
    marginHorizontal: "6%",
  },

  header_container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  header__username_text: {
    fontSize: 24,
    color: "black",
  },

  small__white_text: {
    alignSelf: "flex-start",
    marginTop: 3,
    fontWeight: 600,
    color: "white",
  },

  small__black_text: {
    fontWeight: 600,
    color: "black",
    alignSelf: "flex-start",
    marginTop: 3,
  },

  profile__buttons_container: {
    marginTop: 30,
  },

  profile_button: {
    padding: 21,
    marginTop: 9,
    marginBottom: 9,

    flexDirection: "row",
    justifyContent: "space-between",
    // alignItems: "center",

    borderRadius: 12,
    backgroundColor: "white",
  },

  profile_button__icon: {
    width: 21,
    color: "rgb(247, 127, 0)"

  },

  rating_container: {
    marginTop: 9, 
    flexDirection: 'row'
  },
  
  rating_text: {
    fontWeight: 600,
    marginLeft: 12,
    color: "black"
  },
  ratingIcon:{
    color: "green"
  },

  image: {
    height: 45,
    width: 45,
    resizeMode: 'contain',
    borderRadius: 100
  },

  logoutBtnText: {
    color: "rgb(214, 40, 40)",
    margin: 3,
    marginLeft: 9
  }
});

export default styles;