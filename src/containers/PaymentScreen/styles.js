import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    // alignItems: 'center', causes an error ive never seen
    flexDirection: 'row',
    // margin: '3%',
    width: "100%",
    height: "100%"
  },
  payment__heading__container: {
    color: 'red',
    // margin: "3%"
    margin: 9,
    backgroundColor: "white",
    borderRadius: 9
  },

  payment__container: {
    display: "flex",
    backgroundColor: "white",
    borderRadius: 9,
    flexDirection: "column",
    width: 360,
    padding: 12
  },

  payment__heading: {
    fontSize: 24,
    margin: 18,
  },

  payment__method__button: {
    display: "flex",
    flexDirection: 'row',
    margin: 12,
    // backgroundColor: "grey",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 9
    
    
  }
  
});

export default styles;