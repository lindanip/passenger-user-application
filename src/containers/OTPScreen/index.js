import { View, Text, TextInput, Button, SafeAreaView, TouchableOpacity, Image } from 'react-native'
import React, { useContext, useState } from 'react'
import { Formik } from 'formik'
import { useNavigation, useRoute } from '@react-navigation/native'

// import { AuthContext } from '../../context/AuthProvider'
import styles from './styles'
import { ScrollView } from 'react-native-gesture-handler'

const INITIAL_VALUES = {
  otp: ''
}

const OTPScreen = () => {

  const navigation = useNavigation()

  const [ loading, setLoading ] = useState(false)
  const [ showErrorMessage, setShowErrorMessage ] = useState(false)
  const [ errorMessage, setErrorMessage ] = useState(null)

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
          <Text style={styles.heading}>enter opt</Text>
        </View>
        <View style={styles.form_container}>
          <Formik
            initialValues={INITIAL_VALUES}
            onSubmit={values => {
              const { otp } = values

              if (!otp){
                setShowErrorMessage(true)
                setErrorMessage("please enter the required fields")
              }
              else {
                // forgotPassword({ email })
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
        </View>
        <View style={styles.form_bottom_links_container}>
            <TouchableOpacity
              onPress={() => navigation.navigate('SignUpScreen')}
              style={styles.form_bottom_link}
            >
              <Text
                style={styles.form_bottom_link__text}
              >resend otp</Text>
            </TouchableOpacity>
          </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default OTPScreen