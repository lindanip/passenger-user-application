import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native'
import React, { useContext, useState } from 'react'
import { Formik } from 'formik'
import { useNavigation, useRoute } from '@react-navigation/native'
import { Auth } from 'aws-amplify'

import { AuthContext } from '../../context/AuthProvider'
import styles from './styles'

const INITIAL_VALUES = {
  verifyPassword: '',
  password: '',
  otp: ''
}

const ChangePasswordScreen = () => {
  const { persistUser } = useContext(AuthContext)
  const navigation = useNavigation()
  const route = useRoute()

  const [ loading, setLoading ] = useState(false)
  const [ showErrorMessage, setShowErrorMessage ] = useState(false)
  const [ errorMessage, setErrorMessage ] = useState(null)

  const changePassword = async ({ otp, password }) => {
    try {
      const data = await Auth.forgotPasswordSubmit(route.params.email, otp, password)
      // route.params.email
      console.log('change_password_data', data);
      navigation.navigate("SignInScreen")
    } catch (error) {
      console.log('error_change_password', error);
      setLoading(false)
    }
  }

  const getImage = () => {
    return require('../../../assets/')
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
            <Text style={styles.heading}>change passowrd</Text>
          </View>

          <View style={styles.form_container}>
            <Formik
              initialValues={INITIAL_VALUES}
              onSubmit={values => {
                const { verifyPassword, password, otp } = values
                if (!verifyPassword || !password || !otp) {
                  setShowErrorMessage(true)
                  setErrorMessage("please enter the required fields")
                }
                else {
                  changePassword({ otp, password })
                }
              }}
            >
              {({ handleChange, handleBlur, handleSubmit, values }) => (
                <View>
                  <TextInput
                    placeholder='otp'
                    placeholderTextColor={'rgb(0, 0, 0)'}
                    onChangeText={handleChange('otp')}
                    value={values.otp}
                    style={styles.form__text_input}
                  />
                  <TextInput
                    placeholder='password'
                    secureTextEntry={true}
                    placeholderTextColor={'rgb(0, 0, 0)'}
                    onChangeText={handleChange('password')}
                    value={values.password}
                    style={styles.form__text_input}
                  />
                  <TextInput
                    placeholder='verify password'
                    secureTextEntry={true}
                    placeholderTextColor={'rgb(0, 0, 0)'}
                    onChangeText={handleChange('verifyPassword')}
                    value={values.verifyPassword}
                    style={styles.form__text_input}
                  />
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
                    <Text style={styles.form_submit_button_text}>submit</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>

          <View style={styles.form_bottom_links_container}>
            <TouchableOpacity
              onPress={() => navigation.navigate('SignInScreen')}
              style={styles.form_bottom_link}
            >
              <Text
                style={styles.form_bottom_link__text}
              >sign in</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ChangePasswordScreen