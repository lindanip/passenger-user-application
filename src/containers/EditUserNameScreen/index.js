import { View, Text, SafeAreaView, TextInput, TouchableOpacity } from 'react-native'
import React, { useContext } from 'react'
import { Header } from '../../components'
import styles from './styles'
import { Formik } from 'formik'
import { AuthContext } from '../../context/AuthProvider'
import { Auth } from 'aws-amplify'
import { useNavigation } from '@react-navigation/native'

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
}

const  signIn = ({ username,  lastName }) => {
  console.log("place function here")
}

const EditUserNameScreen = () => {

  const { user } = useContext(AuthContext)
  const navigation = useNavigation()

  const editUserName = async ({ name, family_name }) => {
    try {
      const userResponse = await Auth.currentAuthenticatedUser()

      const result = await Auth.updateUserAttributes(userResponse, {
        name,
        family_name
      })

      console.log("editUserName result\n", result)

      navigation.goBack()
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
          <Text style={styles.heading}>Edit names</Text>
        </View>
        <Formik
          initialValues={INITIAL_VALUES}
          onSubmit={values => {
            const { firstName, lastName  } = values
            // todo check user string 
            console.log("we are here 0", values)

            if (!firstName && !lastName) {
              // todo show error message
              console.log("we are here 1")
              return ;
            }
            else if (firstName && !lastName) {
              // todo change stage to loading
              console.log("we are here 2")
              editUserName({ name: firstName, family_name: user.family_name })
            }
            else if (!firstName && lastName) {
              // todo change stage to loading
              console.log("we are here 3")
              editUserName({ name: user.name, family_name: lastName})
            }
            else if (firstName && lastName) {
              // todo change stage to loading
              console.log("we are here 4")
              editUserName({ name: firstName, family_name: lastName})
            }
          }}
        >
          {({ handleChange, handleSubmit, values }) => (
            <View>
              <TextInput
                placeholder={ "First name"}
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

export default EditUserNameScreen