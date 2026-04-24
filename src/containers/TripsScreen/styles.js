import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  linkIcon: {
    color: "rgb(247, 127, 0)"
  },
  linkText: {
    marginLeft: 9
  },
  image: {
    margin: 15,
    height: 120,
    width: 120,
    resizeMode: 'contain',
    borderRadius: 100
  },
});

export default styles;