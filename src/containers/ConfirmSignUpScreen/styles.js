import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    width: "100%",
    height: "100%",
 
    backgroundColor: "rgb(247, 127, 0)",
  },

  container: {
    width: "96%",
    marginLeft: '2%',
    marginTop: 30,
    
    borderRadius: 21,
    backgroundColor: "rgb(255, 255, 255)",
  },

  logo_image__container: {
    alignItems: "center",
  },

  logo_image: {
    width: 120,
    height: 120,
    
    resizeMode: 'contain',
  },

  heading_container: {
    alignItems: "center",
  },

  heading: {
    fontSize: 30,

    color: "rgb(0, 0, 0)",
  },


  form_container: {
    marginTop: 36,
    marginRight: 36,
    marginBottom: 36,
    marginLeft: 36,
  },

  form__text_input: {
    width: "98%",
    height: 45,
    margin: "1%",
    marginBottom: 12,
    padding: 12,

    borderColor: "rgba(0, 0, 0, 0.2)",
    borderWidth: 1,
    borderRadius: 12,

    color: "rgb(0, 0, 0)",
    
  },

  form__message: {
    margin: "2%",

    color: "rgb(0, 255, 0)",
  },

  form__error_message: {
    margin: "2%",

    color: "rgb(255, 0, 0)",
  },

  form_submit_button: {
    width: "98%",
    margin: "1%",
    height: 45,
    borderRadius: 9,

    backgroundColor: "black",
    
    display: "flex",
    justifyContent:"center",
    alignItems: "center"
  },

  form_submit_button_text: {
    color: "white"
  },

  form_bottom_links_container:{
    marginBottom: 36,

    alignItems: "center",
  },

  form_bottom_link: {
    margin: 3
  },

  form_bottom_link__text: {
    color: "rgb(0, 0, 0)",
  }
});

export default styles;