import * as React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createDrawerNavigator } from '@react-navigation/drawer'

import Icon from '@expo/vector-icons/MaterialCommunityIcons'
import Ionicons from '@expo/vector-icons/Ionicons'

import {
  HomeStack,
  ProfileStack,
  HelpStack,
  TripsStack,
  AuthStack
} from './Stacks'

import {
  AboutScreen
} from '../containers'

import CustomDrawer from './Drawer/CustomDrawer'
import { AuthContext } from '../context/AuthProvider'

const Drawer = createDrawerNavigator()

const AppNavigation = () => {
  const { user, logout } = React.useContext(AuthContext)

  return (
    <NavigationContainer>
      { !user ? (
        <AuthStack />
      ): (
        <Drawer.Navigator
          screenOptions={{
            headerShown: false,
            drawerLabelStyle: {
              color: "black"
            }
          }}
          drawerContent={(props) => <CustomDrawer {...props} />}
        >
          <Drawer.Screen
            name="Home"
            component={HomeStack}
            options={{
              drawerIcon: ({ color }) => (
                <Icon
                  name="home"
                  size={21}
                  color="black"
                />
              )
            }}
          />
          <Drawer.Screen
            name="Trips"
            component={TripsStack}
            options={{
              drawerIcon: ({ color }) => (
                <Ionicons
                  name="time"
                  size={21}
                  color={'black'}
                />
              )
            }}
          />
          <Drawer.Screen
            name="HelpScreen"
            component={HelpStack}
            options={{
              drawerIcon: ({ color }) => (
                <Icon
                  name="help-circle"
                  size={21}
                  color="black"
                />
              )
            }}  
          />
          <Drawer.Screen
            name="Profile"
            component={ProfileStack}
            options={{
              drawerIcon: ({ color }) => (
                <Ionicons
                  name="person"
                  size={21}
                  color="black"
                />
              )
            }}
          />
          <Drawer.Screen 
            name="About"
            component={AboutScreen}
            options={{
              drawerIcon: ({ color }) => (
                <Ionicons
                  name="information-circle"
                  size={21}
                  color="black"
                />
              )
            }}
          />
        </Drawer.Navigator>
      )
    }
    </NavigationContainer>
  )
}

export default AppNavigation
