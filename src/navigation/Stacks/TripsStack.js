import * as React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'


import {
  TripScreen,
  TripsScreen
} from '../../containers';

const Stack = createNativeStackNavigator()

const TripsStack = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name={"TripsScreen"} component={TripsScreen}/>
      <Stack.Screen name={"TripScreen"} component={TripScreen}/>
    </Stack.Navigator>
  )
}

export default TripsStack