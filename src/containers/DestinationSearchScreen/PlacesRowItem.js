import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import styles from './styles'
import Icon from '@expo/vector-icons/FontAwesome'


const PlacesRowItem = ({ data }) => {
  return (
    // <ScrollView>
      <View style={styles.row}>
        <View style={styles.iconContainer}>
          {data.description === 'Home'
            ? <Icon name='home' size={18} color={'rgb(247, 127, 0)'} />
            : <Icon name='location-arrow' size={18} color={'rgb(247, 127, 0)'} />
          }
        </View>
        <Text style={styles.locationText}>{data.description || data.vicinity}</Text>
      </View>
    // </ScrollView>
  )
}

export default PlacesRowItem