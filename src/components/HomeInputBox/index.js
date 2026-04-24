import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign'
import { useNavigation } from '@react-navigation/native'
import styles from './styles'

const HomeInputBox = () => {
  const navigation = useNavigation()
  
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.destination__searchButton}
        onPress={() => navigation.navigate('DestinationSearchScreen')}
      >
        <Icon name="search1" size={15} color="white" />
        <Text
          style={styles.buttonText}
        >
          destination
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default HomeInputBox