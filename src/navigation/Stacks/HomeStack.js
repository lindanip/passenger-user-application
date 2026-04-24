import * as React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import {
  HomeScreen,
  DestinationSearchScreen,
  ChooseVehicleType,
  ConfirmOrderScreen
} from '../../containers'

const Stack = createNativeStackNavigator()

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen}/>
      <Stack.Screen name="DestinationSearchScreen" component={DestinationSearchScreen}/>
      <Stack.Screen name="ChooseVehicleType" component={ChooseVehicleType}/>
      <Stack.Screen name="ConfirmOrderScreen" component={ConfirmOrderScreen}/>
    </Stack.Navigator>
  )
}

export default HomeStack