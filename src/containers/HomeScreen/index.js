import React from 'react'
import { View } from 'react-native'
import { HomeInputBox, HomeMap, HomeNavButton } from '../../components'
import styles from './styles'

const HomeScreen = () => {
  return (
    <View style={styles.screen}>
      <HomeNavButton hamburger={true}/>
      <HomeMap/>
      <HomeInputBox />
    </View>
  )
}

export default HomeScreen