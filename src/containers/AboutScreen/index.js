import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native'
import React from 'react'
import styles from './styles'
import Icon from '@expo/vector-icons/FontAwesome';
import { Header } from '../../components';

const AboutScreen = () => {
  const onPress = () => console.log('pressed')

  const options = [
    {
      icon: 'question-circle',
      title: 'How to use',
      onPress: () => console.log('pressed')
    },
    {
      icon: 'list',
      title: 'Terms of Use',
      onPress: () => console.log('pressed')
    },
    {
      icon: 'shield',
      title: 'Privacy Policy',
      onPress: () => console.log('pressed')
    },
    {
      icon: 'star',
      title: 'Rate us in the App Store ',
      onPress: () => console.log('pressed')
    },
    {
      icon: 'mouse-pointer',
      title: 'Visit our website',
      onPress: () => console.log('pressed')
    },
    {
      icon: 'facebook',
      title: 'Follow us on Facebook',
      onPress: () => console.log('pressed')
    },
    {
      icon: 'twitter',
      title: 'Follow us on Twitter',
      onPress: () => console.log('pressed')
    },
    {
      icon: 'instagram',
      title: 'Follow us on Instagram',
      onPress: () => console.log('pressed')
    }
  ]


  return (
    <SafeAreaView style={styles.screen}>
      <Header />
      <View style={styles.container} >
        {
          options.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={onPress}
              style={[ styles.list_item, {
                backgroundColor: "white"
              }]}
            >
              <Icon
                name={item.icon}
                size={15}
                style={styles.list_item__icon}
              />
              <Text style={styles.list_item__text}>{item.title}</Text>
            </TouchableOpacity>
          ))
        }
      </View>
    </SafeAreaView>
  )
}

export default AboutScreen