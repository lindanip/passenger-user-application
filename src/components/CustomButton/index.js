import { Pressable, Text  } from 'react-native'
import React from 'react'
import styles from './styles'

const CustomButton = ({ onPress, text }) => {
  return (
    <Pressable
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.button}>{text}</Text>
    </Pressable>
  )
}

export default CustomButton