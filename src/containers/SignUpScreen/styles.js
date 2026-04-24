import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  screen: {
    width: "100%",
    height: "100%",
 
    backgroundColor: "rgb(247, 127, 0)",
  },

  container: {
    width: "98%",
    marginLeft: '1%',
    marginTop: 30,
    
    borderRadius: 21,
    backgroundColor: "rgb(255, 255, 255)",
  },

  logo_image__container: {
    alignItems: "center",
  },

  logo_image: {
    width: 120,
    margin: 21,    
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
  from__text_input_group: {
    height: 45,
    margin: "1%",
    marginBottom: 12,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between",


    borderWidth: 1,
    borderRadius: 12,
    borderColor: "rgba(0, 0, 0, 0.2)",

  },
  from__phone_code_button: {
    marginLeft: 12,
  },

  form__phone_input: {
    color: "rgb(0, 0, 0)",
    width: "81%",

    borderLeftWidth: 1,
    borderLeftColor: "rgba(0, 0, 0, 0.2)",
    paddingLeft: 12,
  },

  form__password_input: {
    marginHorizontal: 12,
    width: "81%",

    borderRightWidth: 1,
    borderRightColor: "rgba(0, 0, 0, 0.2)",
    paddingHorizontal: 12,
  },

  eye_icon: {
    marginRight: 12,
    color: "rgba(0, 0, 0, 0.5)",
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
    margin: 9
  },

  form_bottom_link__text: {
    color: "rgb(0, 0, 0)",
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
});

export default styles;