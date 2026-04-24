import { View, Text, TextInput, SafeAreaView, TouchableOpacity, Settings } from 'react-native'
import React, { useEffect, useState } from 'react'
import Icon from '@expo/vector-icons/FontAwesome'
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete'

import styles from './styles'
// import PlacesRowItem from './PlacesRowItem';
import { useNavigation } from '@react-navigation/native'
import { Header } from '../../components'

const SettingsScreen = () => {
  const navigation = useNavigation()

  return (
    <SafeAreaView>
      <Header isMainScreen={false}/>
      <View style={styles.container}>
      </View>
      <TouchableOpacity
      style={styles.confirmButton}
        onPress={() => navigation.goBack()}
      >
        <Text>back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default SettingsScreen

    