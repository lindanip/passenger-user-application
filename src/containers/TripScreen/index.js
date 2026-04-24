import { View, Text, TextInput, SafeAreaView, TouchableOpacity, ScrollView, Image, Linking } from 'react-native'
import React, { useEffect, useState } from 'react'
import Icon from '@expo/vector-icons/FontAwesome'
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete'

import styles from './styles'
import { useNavigation, useRoute } from '@react-navigation/native'
import { Header } from '../../components'

const data = {
  driver: {
    name: "Nkete Jonas",
    vehicleType: "nissan np200",
    licensePlate: "JN58MGGP"
  },
  date: 1681925520,
  price: 530,
  discount: 0,
  bookingFee: 1.1,
  totalPrice: 531.1,
  paymentMethod: "card",
  cardNumberLastDigits: 4321,

  location: {
    source: {
      name: "75 Loveday, Johannesburg, CBD",
      latitude: "2.33456789",
      longitude: '2.34567890',
      time: '08:37'
    },
    destination: {
      name: "75 Lower, Morningside Sandton, Johannesburg",
      latitude: "2.33456789",
      longitude: '2.34567890',
      time: '10:37'
    }
  }
}

const TripScreen = () => {
  const { params } = useRoute()
  const { item } = params

  console.log('checago', item.sourcename);

  const [ originText, setOriginText ] = useState(null)
  const [ destinationText, setDestinationText ] = useState(null)

  const navigation = useNavigation()
  const getImage = () => {
    return require('../../../assets/images/blank-profile-picture.png')
  }

  if (!item) 
    return ;

  return (
    <SafeAreaView>
      <Header isMainScreen={false}/>
      <ScrollView style={styles.trip__scroll__container}>

          <Text style={styles.trip__heading__1}>Trip details</Text>

          <View style={styles.trip__details__container}>
            <Text style={styles.trip__heading__2}>Trip</Text>

            <View>
              <View style={styles.trip__details__text__flex}>
                <Text style={styles.trip__p}>From</Text>
                <Text style={styles.trip__p}>{item.sourceName}</Text>
              </View>
              <View style={styles.trip__details__text__flex}>
                <Text style={styles.trip__p}>{data.location.source.time}</Text>
                <Text style={styles.trip__p}>{data.location.source.time}</Text>
              </View>
              <View style={styles.trip__details__text__flex}>
                <Text style={styles.trip__p}>To</Text>
                <Text style={styles.trip__p}>{data.location.destination.name}</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.trip__button}
              onPress={() => Linking.openURL("https://www.zendesk.com")}
            >
              <Text>Get help with trip</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.trip__details__container}>
            <Text style={styles.trip__heading__2}>Driver</Text>
            <Image
              source={getImage()}
              style={styles.trip__profile__image}
            />
            
            <View style={styles.trip__details__text__flex}>
              <Text style={styles.trip__p}>Name</Text>
              <Text style={styles.trip__p}>{data.driver.name}</Text>
            </View>
            
            <View style={styles.trip__details__text__flex}>
              <Text style={styles.trip__p}>Number plate</Text>
              <Text style={styles.trip__p}>{data.driver.licensePlate}</Text>
            </View>
          
            <TouchableOpacity
              style={styles.trip__button}
              onPress={() => console.log('pressed')}
            >
              <Text>Contact driver</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.trip__details__container}>
            <Text style={styles.trip__heading__2}>Payment</Text>

            <View style={styles.trip__details__text__flex}>
              <Text style={styles.trip__p}>Trip price</Text>
              <Text style={styles.trip__p}>R {data.price}</Text>
            </View>

            <View style={styles.trip__details__text__flex}>
              <Text style={styles.trip__p}>Booking fee</Text>
              <Text style={styles.trip__p}>R {data.bookingFee}</Text>
            </View>

            <View style={styles.trip__details__text__flex}>
              <Text style={styles.trip__p}>Total fee</Text>
              <Text style={styles.trip__p}>R {data.totalPrice}</Text>
            </View>

            <View style={styles.trip__details__text__flex}>
              <Text style={styles.trip__p}>Payment method</Text>
              <Text style={styles.trip__p}>{data.paymentMethod}</Text>
            </View>

            <TouchableOpacity
              style={styles.trip__button}
              onPress={() => navigation.goBack()}
            >
              <Text>Download receipt</Text>
            </TouchableOpacity>
          </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default TripScreen

    