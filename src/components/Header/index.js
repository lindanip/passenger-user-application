import React from 'react'
import { View, TouchableOpacity } from 'react-native'
import Icon from '@expo/vector-icons/MaterialCommunityIcons'
import { useNavigation, DrawerActions } from '@react-navigation/native'

import styles from './styles'

const Header = ({ isMainScreen }) => {
  const naviation = useNavigation()

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header_button}
        onPress={() => {
          isMainScreen ?
            naviation.dispatch(DrawerActions.openDrawer()) :
            naviation.goBack()
        }}
      >
        {
          isMainScreen ? (
            <Icon
              name="menu"
              size={33}
              style={styles.header_button_icon}
            />
          ):(
            <Icon
              name="arrow-left"
              size={30}
              style={styles.header_button_icon}
            />
          )
        }
        
      </TouchableOpacity>
    </View>
  )
}

export default Header

Header.defaultProps = {
  isMainScreen: true
}