import { StyleSheet } from "react-native"

const styles = StyleSheet.create({
  container: {
    // backgroundColor: "rgb(247, 127, 0)"
    backgroundColor: "rgb(234, 234, 234)"
  },
  nav_header__container: {
    padding: 21,
    margin: 6,
    marginTop: 45,

    borderRadius: 9,

    // backgroundColor: "rgb(0, 0, 0)",
  },

  nav_user_info__container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },

  nav__profile_image: {
    height: 30,
    width: 30,
    marginRight: 9,

    resizeMode: 'contain',
    borderRadius: 100,
  },
  
  nav__user_text: {
    fontSize: 18,
    fontWeight: "600",

    // color: "white",
  },

  nav__rating_block: {
    marginTop: 9,

    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },

  nav_header_button: {
    marginTop: 21,
    borderRadius: 9,

    // color: "white",
  },

  small__white_text: {
    // color: "white",
  },

  nav__version_block: {
    marginTop: 0,
    padding: 21
  },
  
  nav__version_text: {
    fontSize: 15,
    fontWeight: 600,
  },
})

export default styles