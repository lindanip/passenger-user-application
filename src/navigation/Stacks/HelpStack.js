import * as React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import {
  HelpScreen
} from '../../containers';

const Stack = createNativeStackNavigator()

const HelpStack = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name={"HelpScreen"} component={HelpScreen}/>
    </Stack.Navigator>
  )
}

export default HelpStack