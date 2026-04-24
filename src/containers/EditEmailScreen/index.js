import { View, Text, SafeAreaView, TextInput, TouchableOpacity } from 'react-native'
import React, { useContext } from 'react'
import { Header } from '../../components'
import styles from './styles'
import { Formik } from 'formik'
import { AuthContext } from '../../context/AuthProvider'
import { Auth } from 'aws-amplify'

const INITIAL_VALUES = {
  email: '',
}

const EditEmailScreen = () => {

  const { user } = useContext(AuthContext)

  const editEmail = async () => {
    try {
      const userResponse = await Auth.currentAuthenticatedUser()

      const result = await Auth.updateUserAttributes(userResponse, {
        name: "Shabaz",
        family_name: "Zhazba",
        phone_number: ""
      })

      console.log("editUserName result\n", result)
    }
    catch (error) {
      console.log("editUserName error\n", error)
    }
  }

  return (
    <SafeAreaView style={{ width: "100%", height: "100%"}}>
      <Header isMainScreen={false}/>
      
      <View style={styles.formContainer}>
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Edit email</Text>
        </View>
        <Formik
          initialValues={INITIAL_VALUES}
          onSubmit={values => {
            editEmail()            
          }}
        >
          {({ handleChange, handleSubmit, values }) => (
            <View>
              <TextInput
                placeholder={ "email"}
                placeholderTextColor={'rgba(0, 0, 0, 0.9)'}
                onChangeText={handleChange('email')}
                value={values.email}
                style={styles.formTextInput}
              />

              <TouchableOpacity
                onPress={handleSubmit}
                style={styles.formButton}
              >
                <Text style={styles.formButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          )}
        </Formik>
        <View style={styles.formLinksContainer}></View>
      </View>
    </SafeAreaView>
  )
}

export default EditEmailScreen