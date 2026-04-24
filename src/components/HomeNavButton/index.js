import React from 'react'
import { View, TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import styles from './styles'

const HomeNavButton = ({ hamburger }) => {

  const navigation = useNavigation()
  return (
    <View style={styles.container}>
      { hamburger ? 
        (
          <TouchableOpacity
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            style={styles.menuButton}
          >
            <Icon
              name="menu"
              size={24}
              style={styles.menuIcon}
            />
          </TouchableOpacity>
        ) : (
            <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.menuButton}
          >
            <Icon
              name="arrow-left"
              size={24}
              style={styles.menuIcon}
            />
          </TouchableOpacity>
        )
      }
    </View>
  )
}

export default HomeNavButton