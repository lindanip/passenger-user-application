import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { Formik } from 'formik'
// import * as yup from 'yup'
import { Auth } from 'aws-amplify'
import { AntDesign } from '@expo/vector-icons';


import styles from './styles'
import { useNavigation } from '@react-navigation/native'
import { SocialSignInButtons } from '../../components'

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '', 
  password: '',
  verifyPassword: '',
  agreement: false,
  countryCode: '+27'
}

const SignUpScreen = () => {
  const navigation = useNavigation()

  const [ loading, setLoading ] = useState(false)
  const [ showErrorMessage, setShowErrorMessage ] = useState(false)
  const [ errorMessage, setErrorMessage ] = useState(null)

  const [showPassword, setShowPassword] = useState(false)
  const [showVerificationPassword, setShowVerificationPassword] = useState(false)

  const formatPhoneNumber = ({ phoneNumber }) => {
    if (phoneNumber.length == 9)
      return `+27${phoneNumber}`
    else if (phoneNumber.length == 10)
      return `+27${phoneNumber.substr(1, 10)}`
    else {
      return null
    }
  }

  async function signUp({  firstName, lastName, password, email, phoneNumber }) {
    setShowErrorMessage(false)
    setErrorMessage("")
    setLoading(true)

    try {
      const formattedPhoneNumber = formatPhoneNumber({ phoneNumber })

      if (formattedPhoneNumber == null) {
        setLoading(false)
        setShowErrorMessage(true)
        setErrorMessage("please use the correct phone number")
        return 
      }
      
      await Auth.signUp({
        username: email,
        password,
        attributes: {
          email,
          phone_number: formattedPhoneNumber,
          name: firstName,
          family_name: lastName
        },
        autoSignIn: {
          enabled: true,
        }
      });
  
      setLoading(false)
      navigation.navigate("ConfirmSignUpScreen", { email })

    } catch (error) {
      setLoading(false)
      setShowErrorMessage(true)
      setErrorMessage("error:", error.code)

      if (error.code == 'UsernameExistsException') {
        setShowErrorMessage(true)
        setErrorMessage("user already exist")
        
      }
      else if (error.code == 'InvalidParameterException') {
        setShowErrorMessage(true)
        setErrorMessage("invalid email")
        
      }
      else {
        setShowErrorMessage(true)
        setErrorMessage("error:", error.code)
        console.log(error)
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
          <Text style={styles.heading}>sign up</Text>
        </View>
        <View style={styles.form_container}>
          <Formik
            initialValues={INITIAL_VALUES}
            // validationSchema={validationSchema}
            enableReinitialize
            validateOnChange={false}
            onSubmit={values => {
              const { email, firstName, lastName, phoneNumber, password, verifyPassword } = values

              if (loading)
                return
              else if (!email || !firstName || !lastName || !phoneNumber || !password || !verifyPassword ) {
                setShowErrorMessage(true)
                setErrorMessage("please enter the required fields")
              }
              else {
                signUp({ firstName, lastName, email: email.trim(), phoneNumber: phoneNumber.trim(), password })
              }
            }}
          >
            {({ handleChange, handleSubmit, values, errors, setFieldTouched }) => (
              <View>
                <TextInput
                  placeholder='first name'
                  placeholderTextColor={'rgb(0, 0, 0)'}
                  onChangeText={handleChange('firstName')}
                  // onBlur={() => setFieldTouched('firstName')}
                  value={values.firstName}
                  style={styles.form__text_input}
                />
                
                <TextInput
                  placeholder='last name'
                  placeholderTextColor={'rgb(0, 0, 0)'}
                  onChangeText={handleChange('lastName')}
                  value={values.lastName}
                  style={styles.form__text_input}
                />
                
                <View style={styles.from__text_input_group}>
                  <TouchableOpacity style={styles.from__phone_code_button}>
                    <Text>+27</Text>
                  </TouchableOpacity>
                  <TextInput
                    placeholder='phone number'
                    placeholderTextColor={'rgb(0, 0, 0)'}
                    onChangeText={handleChange('phoneNumber')}
                    value={values.phoneNumber}
                    style={styles.form__phone_input}
                    keyboardType="phone-pad"
                  />
                </View>

                <TextInput
                  placeholder='email'
                  placeholderTextColor={'rgb(0, 0, 0)'}
                  onChangeText={handleChange('email')}
                  value={values.email}
                  style={styles.form__text_input}
                  keyboardType="email-address"
                />

                <View style={styles.from__text_input_group}>
                  <TextInput
                    placeholder='password' 
                    secureTextEntry={!showPassword}
                    placeholderTextColor={'rgb(0, 0, 0)'}
                    onChangeText={handleChange('password')}
                    value={values.password}
                    style={styles.form__password_input}
                  />
                  <AntDesign
                    name={showPassword ? 'eye' : 'eyeo'}
                    size={20}
                    style={styles.eye_icon}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                </View>

                <View style={styles.from__text_input_group}>
                  <TextInput
                    placeholder='verify password'
                    secureTextEntry={!showVerificationPassword}
                    placeholderTextColor={'rgb(0, 0, 0)'}
                    onChangeText={handleChange('verifyPassword')}
                    value={values.verifyPassword}
                    style={styles.form__password_input}
                  />
                  <AntDesign
                    name={showVerificationPassword ? 'eye' : 'eyeo'}
                    size={20}
                    style={styles.eye_icon}
                    onPress={() => setShowVerificationPassword(!showVerificationPassword)}
                  />
                </View>

                {
                  showErrorMessage &&
                    <Text style={styles.form__error_message}>
                      {errorMessage}
                    </Text>
                }

                <TouchableOpacity
                  onPress={handleSubmit}
                  disabled={loading ? true: false}
                  style={styles.form_submit_button}
                >
                  <Text style={styles.form_submit_button_text}>{loading ? "loading..." : "sign up"}</Text>
                </TouchableOpacity>
              </View>
            )}
          </Formik>
        </View>

        <SocialSignInButtons />

        <View style={styles.form_bottom_links_container}>
            <TouchableOpacity
              onPress={() => navigation.navigate('SignInScreen')}
              style={styles.form_bottom_link}
            >
              <Text
                style={styles.form_bottom_link__text}
              >Already have a account?, sign in</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPasswordScreen')}
              style={styles.form_bottom_link}
            >
              <Text
                style={styles.form_bottom_link__text}
              >forgot password</Text>
            </TouchableOpacity>
          </View>
      </ScrollView>
    </SafeAreaView>
  )
};

export default SignUpScreen