import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native'
import React, { useContext, useState } from 'react'
import { Formik } from 'formik'
import { useNavigation } from '@react-navigation/native'
import { Auth } from 'aws-amplify'

import { AuthContext } from '../../context/AuthProvider'
import styles from './styles'
import { getPackageVersionNumber } from '../../utils/getVersionNumber'
import { SocialSignInButtons } from '../../components'

const INITIAL_VALUES = {
  email: '',
  password: '',
}

const SignInScreen = () => {
  const { persistUser } = useContext(AuthContext)
  const navigation = useNavigation()

  const [ loading, setLoading ] = useState(false)
  const [ showErrorMessage, setShowErrorMessage ] = useState(false)
  const [ errorMessage, setErrorMessage ] = useState(null)
  const [showPassword, setShowPassword] = useState(false)

  const login = async ({ email, password }) => {
    try {
      setLoading(true)
      const user = await Auth.signIn({ username: email, password });
  
      persistUser(user)

    } catch (error) {
      console.log('error_signin', error.code);
      setLoading(false)

      if (error.code == "UserNotFoundException") {
        setShowErrorMessage(true)
        setErrorMessage("incorrect email or password")
      }
      else if (error.code == "NotAuthorizedException") {
        setShowErrorMessage(true)
        setErrorMessage("incorrect email or password")
      }
    }
  }

  const getImage = () => {
    return require('../../../assets/pngs/vehicle-top.png')
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView style={styles.scroll_view}>
        <View style={styles.container}>
          <View style={styles.logo_image__container}>
            <Image
              source={getImage()}
              style={styles.logo_image}
            />
          </View>
          <View style={styles.heading_container}>
            <Text style={styles.heading}>sign in</Text>
          </View>

          <View style={styles.form_container}>
            <Formik
              initialValues={INITIAL_VALUES}
              onSubmit={values => {
                const { email, password } = values
                if (!email || !password) {
                  setShowErrorMessage(true)
                  setErrorMessage("please enter email and password")
                }
                else {
                  login({ email, password })
                }
              }}
            >
              {({ handleChange, handleBlur, handleSubmit, values }) => (
                <View>
                  <TextInput
                    placeholder='email'
                    placeholderTextColor={'rgb(0, 0, 0)'}
                    onChangeText={handleChange('email')}
                    value={values.email}
                    style={styles.form__text_input}
                  />
                  <View style={styles.from__text_input_group}>
                    <TextInput
                      placeholder='password'
                      secureTextEntry={true}
                      placeholderTextColor={'rgb(0, 0, 0)'}
                      onChangeText={handleChange('password')}
                      value={values.password}
                      style={styles.form__text_input}
                    />
                    
                  </View>
                  {
                    showErrorMessage &&
                      <Text style={styles.form__error_message}>
                        {errorMessage}
                      </Text>
                  }
                  <TouchableOpacity
                    disabled={ loading && true }
                    onPress={handleSubmit}
                    style={styles.form_submit_button}
                  >
                    <Text style={styles.form_submit_button_text}>{ loading ? "loading..." : "sign in"}</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>

          <SocialSignInButtons />

          <View style={styles.form_bottom_links_container}>
            <TouchableOpacity
              onPress={() => navigation.navigate('SignUpScreen')}
              style={styles.form_bottom_link}
            >
              <Text
                style={styles.form_bottom_link__text}
              >Dont have an account?, sign up</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPasswordScreen')}
              style={styles.form_bottom_link}
            >
              <Text
                style={styles.form_bottom_link__text}
              >Forgot password</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity
              onPress={() => navigation.navigate('ConfirmSignUpScreen')}
              style={styles.formLinksButton}
            >
              <Text
                style={styles.formLinksText}
              >confirm password</Text>
            </TouchableOpacity> */}

            <View style={styles.form_bottom_link}>
              <Text style={styles.form_bottom_link__text}>{getPackageVersionNumber()}</Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignInScreen