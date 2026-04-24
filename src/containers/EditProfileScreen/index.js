import { View, Text, SafeAreaView, TextInput, TouchableOpacity } from 'react-native'
import React, { useContext } from 'react'
import { Header } from '../../components'
import styles from './styles'
import { Formik } from 'formik'
import { AuthContext } from '../../context/AuthProvider'

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
}

const  signIn = ({ username,  lastName }) => {
  console.log("place function here")
}

const EditProfileScreen = () => {

  const { user } = useContext(AuthContext)

  return (
    <SafeAreaView style={{ width: "100%", height: "100%"}}>
      <Header isMainScreen={false}/>
      
      <View style={styles.formContainer}>
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Edit profile</Text>
        </View>
        <Formik
          initialValues={INITIAL_VALUES}
          onSubmit={values => {
            signIn({ username: values.firstName, lastName: values.lastName })
            console.log("THESE ARE THE FINAL::",values)
            
          }}
        >
          {({ handleChange, handleSubmit, values }) => (
            <View>
              <TextInput
                placeholder={ "plac"}
                placeholderTextColor={'rgba(0, 0, 0, 0.9)'}
                onChangeText={handleChange('firstName')}
                value={values.firstName}
                style={styles.formTextInput}
              />
              <TextInput
                placeholder='Last name' 
                placeholderTextColor={'rgba(0, 0, 0, 0.9)'}
                onChangeText={handleChange('lastName')}
                value={values.lastName}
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

export default EditProfileScreen