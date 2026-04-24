import { View, Text, SafeAreaView, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { Formik } from 'formik'
import { Header } from '../../components'
import styles from './styles';

const INITIAL_VALUES = {
  firstName: '',
  password: '',
}

const AddBankCardScreen = () => {
  return (
    <SafeAreaView style={{ width: "100%", height: "100%"}}>

      <Header isMainScreen={false}/>
      <Text>Add new card</Text>
      <View style={styles.formContainer}>
        <Formik
          initialValues={INITIAL_VALUES}
          onSubmit={values => {
            // signIn({ username: values.firstName, password: values.password })
            // console.log("THESE ARE THE FINAL::",values)
            
          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values }) => (
            <View>
              <TextInput
                placeholder='Card number'
                placeholderTextColor={'rgba(255, 255, 255, 0.9)'}
                onChangeText={handleChange('firstName')}
                // onBlur={handleBlur('name')}
                value={values.firstName}
                style={styles.formTextInput}
              />
              <TextInput
                placeholder='Expiry date' 
                placeholderTextColor={'rgba(255, 255, 255, 0.9)'}
                onChangeText={handleChange('password')}
                // onBlur={handleBlur('email')}
                value={values.password}
                style={styles.formTextInput}
              />
              <TextInput
                placeholder='cvc' 
                placeholderTextColor={'rgba(255, 255, 255, 0.9)'}
                onChangeText={handleChange('password')}
                // onBlur={handleBlur('email')}
                value={values.password}
                style={styles.formTextInput}
              />
              
              <View>
                <Text> Some more inforamtion about the card usage</Text>
              </View>
              <TouchableOpacity
                onPress={handleSubmit}
                style={styles.formButton}
              >
                <Text style={styles.formButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          )}
        </Formik>
      </View>
    </SafeAreaView>
  )
}

export default AddBankCardScreen