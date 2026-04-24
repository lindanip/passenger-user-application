import * as React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'


import {
  ProfileScreen,
  EditPhoneNumberScreen,
  EditAddressScreen,
  SettingsScreen,
  PaymentScreen,
  AddBankCardScreen,
  ConfirmDeleteAccountScreen,
  EditUserNameScreen,
  EditEmailScreen
} from '../../containers';

const Stack = createNativeStackNavigator()

const ProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown: false
    }}>
      {/* check if the profileScreen is typed correctly on navigation */}
      <Stack.Screen name={"ProfileScreen"} component={ProfileScreen}/>
      <Stack.Screen name={"EditUserNameScreen"} component={EditUserNameScreen}/>
      <Stack.Screen name={"EditAddressScreen"} component={EditAddressScreen}/>
      <Stack.Screen name={"SettingsScreen"} component={SettingsScreen}/>
      <Stack.Screen name={"PaymentScreen"} component={PaymentScreen}/>
      <Stack.Screen name={"AddBankCardScreen"} component={AddBankCardScreen}/>
      <Stack.Screen name={"ConfirmDeleteAccountScreen"} component={ConfirmDeleteAccountScreen}/>
      <Stack.Screen name={"EditPhoneNumberScreen"} component={EditPhoneNumberScreen}/>
      <Stack.Screen name={"EditEmailScreen"} component={EditEmailScreen}/>
    </Stack.Navigator>
  )
}

export default ProfileStack