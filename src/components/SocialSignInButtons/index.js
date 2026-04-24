import { View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './styles'


const SocialSignInButtons = () => {
  const onSignInWithApple = () => {
    console.log('apple')
  };

  const onSignInWithFacebook = () => {
    console.log('facebook')
  };

  const onSignInWithGoogle = () => {
    console.log('google')
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onSignInWithApple}>
        <Image style={styles.social_icon} source={require('../../../assets/icons8-apple-logo-50.png')} />
      </TouchableOpacity>
      <TouchableOpacity onPress={onSignInWithFacebook}>
        <Image style={styles.social_icon}  source={require('../../../assets/icons8-facebook-48.png')} />
      </TouchableOpacity>
      <TouchableOpacity onPress={onSignInWithGoogle}>
        <Image style={styles.social_icon}  source={require('../../../assets/icons8-google-48.png')} />
      </TouchableOpacity>
    </View>
  );
};

export default SocialSignInButtons;
