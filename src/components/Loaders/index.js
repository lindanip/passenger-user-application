import React from 'react';
import Lottie from 'lottie-react-native'
import { StyleSheet, View } from 'react-native'

export default function Loaders() {
  return (
    <View style={[ styles.container ]}>
      <Lottie style={{ width: 90, height: 90 }} source={require('../../../assets/lotties/loader.json')} autoPlay loop />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  }
})