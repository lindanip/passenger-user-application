import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Header } from '../../components'
import styles from './styles'

import Icon from '@expo/vector-icons/FontAwesome'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import AntDesign from '@expo/vector-icons/AntDesign'
import { useNavigation } from '@react-navigation/native'

const PaymentScreen = () => {
  const navigation = useNavigation()

  return (
    <SafeAreaView style={{ width: "100%", height: "100%"}}>
      
      <Header isMainScreen={false}/>

      <ScrollView style={styles.container}>
          <Text style={styles.payment__heading}>Payment</Text>        
        
        <View style={styles.payment__heading__container}>
          <Text style={styles.payment__heading}>Balance</Text>
          <Text style={styles.payment__heading}>R 0</Text>
        </View>

        <View style={styles.payment__container}>
          <Text style={styles.payment__heading}>Payment methods</Text>

          <TouchableOpacity
            style={styles.payment__method__button}
            onPress={() => console.log("pressed")}
          >
            <Icon name="cc-mastercard" size={30}/>
            <Text>****4175</Text>
            <MaterialCommunityIcons name="radiobox-marked" size={30} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.payment__method__button}
            onPress={() => console.log("pressed")}
          >
            <MaterialCommunityIcons name="cash" size={30} />
            <Text>cash</Text>
            <MaterialCommunityIcons name="radiobox-marked" size={30} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.payment__method__button}
            onPress={() => navigation.navigate('AddBankCardScreen')}
          >
            <Icon name="credit-card" size={30} />
            <Text>Add debit/credit card</Text>
            <AntDesign name='right' size={30}/>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default PaymentScreen