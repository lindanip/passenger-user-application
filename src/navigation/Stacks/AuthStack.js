import * as React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import {
  SignUpScreen,
  SignInScreen,
  ForgotPasswordScreen,
  ConfirmSignUpScreen,
  OTPScreen,
  ChangePasswordScreen
} from '../../containers';

const Stack = createNativeStackNavigator()

const AuthStack = () => {
  //  const showWhichScreen = showOtpScreen == false ? "LoginScreen" : "ConfirmRegistrationScreen"
  const showWhichScreen = "LoginScreen"

  return (
    <Stack.Navigator
      initialRouteName={showWhichScreen}
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name={"SignInScreen"} component={SignInScreen}/>
      <Stack.Screen name={"SignUpScreen"} component={SignUpScreen}/>
      <Stack.Screen name={"ForgotPasswordScreen"} component={ForgotPasswordScreen}/>
      <Stack.Screen name={"ConfirmSignUpScreen"} component={ConfirmSignUpScreen}/>
      <Stack.Screen name={"ChangePasswordScreen"} component={ChangePasswordScreen}/>
    </Stack.Navigator>
  )
}

export default AuthStack