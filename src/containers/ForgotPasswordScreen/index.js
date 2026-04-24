import { View, Text, TextInput, Button, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import { Formik } from 'formik'
import { Auth } from 'aws-amplify'

import styles from './styles';
import { useNavigation } from '@react-navigation/native'

const INITIAL_VALUES = {
  email: '',
}

const ForgotPasswordScreen = () => {
  const navigation = useNavigation()

  const [ loading, setLoading ] = useState(false)
  const [ showErrorMessage, setShowErrorMessage ] = useState(false)
  const [ errorMessage, setErrorMessage ] = useState(null)

  const forgotPassword = async ({ email }) => {
    try {
      setLoading(true)
      await Auth.forgotPassword(email)
      navigation.navigate('ChangePasswordScreen', { email })

    } catch (error) {
      setLoading(false)
      console.log(err)
    }
  }

  const getImage = () => {
    return require('../../../assets/pngs/vehicle-top.png')
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView style={styles.container}>
        <View style={styles.logo_image__container}>
            <Image
              source={getImage()}
              style={styles.logo_image}
            />
          </View>
        <View style={styles.heading_container}>
          <Text style={styles.heading}>forgot password</Text>
        </View>
        <View style={styles.form_container}>
          <Formik
            initialValues={INITIAL_VALUES}
            onSubmit={values => {
              const { email } = values

              if (!email){
                setShowErrorMessage(true)
                setErrorMessage("please enter the required fields")
              }
              else {
                forgotPassword({ email })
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
                {
                  showErrorMessage &&
                    <Text style={styles.form__error_message}>
                      {errorMessage}
                    </Text>
                }
                <TouchableOpacity
                  onPress={handleSubmit}
                  style={styles.form_submit_button}
                >
                  <Text style={styles.form_submit_button_text}>Submit</Text>
                </TouchableOpacity>
              </View>
            )}
          </Formik>
          <View style={styles.form_bottom_links_container}>
            <TouchableOpacity
              onPress={() => navigation.navigate('SignUpScreen')}
              style={styles.form_bottom_link}
            >
              <Text
                style={styles.form_bottom_link__text}
              >Sign up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ForgotPasswordScreen