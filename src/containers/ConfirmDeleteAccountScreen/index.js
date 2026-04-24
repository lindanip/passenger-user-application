import { View, Text, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Header } from '../../components'
import styles from './styles'

const ConfirmDeleteAccountScreen = () => {

  const [ selected, setSelected ] = useState()

  const options = [
    {
      id: 1,
      icon: 'radio-button-unchecked',
      reason: 'I am no longer using the my account',
    },
    {
      id: 2,
      icon: 'radio-button-unchecked',
      reason: 'The service is too expensive',
    },
    {
      id: 3,
      icon: 'radio-button-checked',
      reason: 'I want to change my phone number or email',
    },
    {
      id: 4,
      icon: 'radio-button-unchecked',
      reason: 'I dont understand how to use the app',
    },
    {
      id: 5,
      icon: 'radio-button-unchecked',
      reason: 'passenger is not available in my area',
    },
    {
      id: 6,
      icon: 'radio-button-unchecked',
      reason: 'other',
    }
  ]

  useEffect(() => {
    let createArray = []
    options.map(item => createArray.push({ id: item.id, selected: false, icon: item.icon }))

    setSelected(createArray)
    console.log("createaaryres\n", createArray);
  }, [])
  
  return (
    <SafeAreaView style={{ width: '100%', height: '100%', backgroundColor: "rgb(247, 127, 0)"}}>
      <Header isMainScreen={false}/>
      <View
        style={{ margin: '1%', width: '98%' , height: "90%", borderRadius: 9,  backgroundColor: "rgb(255, 255, 255)"}}
      >
        <View style={{ height: '100%', borderRadius: 9 }}>
          <ScrollView style={{ height: '100%', borderRadius: 9 }}>
            {
              selected &&
                options.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                    }} 
                    style={[ styles.container, {
                      backgroundColor: "white"
                    }]}
                  >
                    <MaterialIcons
                      name={item.icon}
                      size={15}
                      style={styles.linkIcon}
                    />
                    <Text style={styles.linkText}>{item.reason}</Text>
                  </TouchableOpacity>
                ))
             }
          </ScrollView >

          <TouchableOpacity
          style={{ margin: "0.5%", width: '99%', padding: 24, backgroundColor: "rgb(3, 3, 3)", borderRadius: 9}}
          >
            <Text
              style={{ color: 'rgb(233, 233, 233)', textAlign: "center"}}
            >Delete account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default ConfirmDeleteAccountScreen