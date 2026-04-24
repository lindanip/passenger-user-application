import React, { useContext, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image
} from 'react-native'
import { Formik } from 'formik'
import { useRoute } from '@react-navigation/native'
import { Auth } from 'aws-amplify'

import styles from './styles'

const INITIAL_VALUES = {
  otp: ''
}

const ConfirmSignUpScreen = () => {

  const [ loading, setLoading ] = useState(false)
  const [ showMessage, setShowMessage ] = useState(false)
  const [ message, setMessage ] = useState(null)
  const [ showErrorMessage, setShowErrorMessage ] = useState(false)
  const [ errorMessage, setErrorMessage ] = useState(null)

  const { params } = useRoute()


  const confirmSignUp = async ({ username, code }) => {
    try {
      await Auth.confirmSignUp(
        username,
        code
      )

    } catch (error) {
      console.log('error_confirming_registration', error.code)

      setShowErrorMessage(true)
      setErrorMessage("something went wrong please try again.")
      setTimeout(() => {
        setShowErrorMessage(false)
      }, 6000)
    }
  }

  const resendConfirmationCode = async () => {
    try {
      await Auth.resendSignUp(params.email)

      setMessage("OTP has been sent.")
      setShowMessage(true)
      setTimeout(() => {
        setShowMessage(false)
      }, 6000)
      
    } catch (error) {
      console.log('error resending code: ', error.code)

      if (error.code == "LimitExceededException") {
        setShowErrorMessage(true)
        setErrorMessage("limit exceeded, please try after some time")
        setTimeout(() => {
          setShowErrorMessage(false)
        }, 6000)
      }
      else {
        setShowErrorMessage(true)
        setErrorMessage("something went wrong please try again.")
        setTimeout(() => {
          setShowErrorMessage(false)
        }, 6000)
      }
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
          <Text style={styles.heading}>confirm signup</Text>
        </View>
        <View style={styles.form_container}>
          <Formik
            initialValues={INITIAL_VALUES}
            onSubmit={values => {
              const { otp } = values

              if (!otp) {
                setShowErrorMessage(true)
                setErrorMessage("please enter the otp")
                setTimeout(() => {
                  setShowErrorMessage(false)
                }, 6000)
              }
              else {
                confirmSignUp({ username: params.email, code: otp })
              }
            }}
          >
            {({ handleChange, handleSubmit, values }) => (
              <View>
                <TextInput
                  placeholder='enter otp'
                  placeholderTextColor={'rgb(0, 0, 0)'}
                  onChangeText={handleChange('otp')}
                  value={values.otp}
                  style={styles.form__text_input}
                />
                {
                  showMessage && message &&
                  <Text style={styles.form__message}>{message}</Text>
                }
                {
                  showErrorMessage && errorMessage &&
                  <Text style={styles.form__error_message}>{errorMessage}</Text>
                }
              
                <TouchableOpacity
                  onPress={handleSubmit}
                  style={styles.form_submit_button}
                >
                  <Text style={styles.form_submit_button_text}>submit</Text>
                </TouchableOpacity>
              </View>
            )}
          </Formik>
          <View style={styles.form_bottom_links_container}>
            <TouchableOpacity
              onPress={() => resendConfirmationCode()}
              style={styles.form_bottom_link}
            >
              <Text
                style={styles.form_bottom_link__text}
              >resend otp</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ConfirmSignUpScreen