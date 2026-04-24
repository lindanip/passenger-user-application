import { View, Text, SafeAreaView, TouchableOpacity, Image } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { HomeNavButton, TripDirectionMap } from '../../components'
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps' // todo
import MapViewDirections from 'react-native-maps-directions' // todo
import { AuthContext } from '../../context/AuthProvider'
import { useRoute, useNavigation } from '@react-navigation/native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'

import './styles'
import styles from './styles'
import { WebsocketContext } from '../../context/WebsocketProvider'
import { getTripPrice } from '../../utils/api'
import { mapCustomStyling } from '../../components/HomeMap/customMapStyling.js'
import Loaders from '../../components/Loaders'

const ConfirmOrderScreen = () => {

  const getImage = () => {
    return require('../../../assets/images/person-2.jpeg')
  }

  const [ showConfirmTrip, setShowConfirmTrip] = useState(true)
  const [ showFindingDriver, setShowFindingDriver ] = useState(false)
  const [ showDriverArriving, setshowDriverArriving ] = useState(false)
  const [ showDriverHasArrived, setshowDriverHasArrived ] = useState(false)
  const [ acceptedTripInfo, setAcceptedTripInfo ] = useState(null)

  const { params } = useRoute()
  const navigation = useNavigation()

  const { isSelected, originText, destinationText, tripDuration, tripDistance } = params

  const { websocket } = useContext(WebsocketContext)
  
  const { user } = useContext(AuthContext)

  const requestTrip = () => {
    setShowConfirmTrip(false)
    setShowFindingDriver(true)

    websocket.send(JSON.stringify({
        action: "request-trip",
        details: {
          userEmail: user.email,
          user: {
            name: user.name,
            family_name: user.family_name,
            phone_number: user.phone_number
          },
          tripOrigin: originText,
          tripDestination: destinationText,
          selectVehicle: isSelected
        }
      }
    ))
  }

  const [ tripPrice, setTripPrice ] = useState(null)
  // import * as Haptics from 'expo-haptics';
  
  useEffect(() => {
    const get = async () => {
      console.log("price_--------data\n", tripDuration,tripDistance)
      const priceData =  await getTripPrice({
        tripOrigin: originText,
        tripDestination: destinationText,
        selectVehicle: isSelected,
        tripDuration,
        tripDistance
      })

      console.log("price_data\n", priceData.data.price)
      setTripPrice(priceData.data.price)
    }
    get();
    
  }, [])

  useEffect(() => {
    websocket.addEventListener("message", (event) => {
      const parsedData = JSON.parse(event.data)
      console.log("on confirm page request trip")
      if (parsedData.message == "trip-accepted") {
        setAcceptedTripInfo(parsedData.trip)
        setshowDriverArriving(true)
      }
      else if (parsedData.message == "driver-arrived") {
        setshowDriverArriving(false)
        setshowDriverHasArrived(true)
      }
      else if (parsedData.message == "end-trip") {
        console.log("end-trip")
      }
    });
  
    websocket.addEventListener("error", (event) => {
      // todo show something went wrong screen
      console.log("Message  server ", event.data);
    });
  
    websocket.addEventListener("close", (event) => {
      // todo show something went wrong screen
      console.log("Message from  ", event.data);
    });
    
  }, [websocket])

  console.log("acceptedTripInfo,,,", acceptedTripInfo);

  return (
    <SafeAreaView styles={{ width: "100%", height: "100%"}}>
      { !showDriverHasArrived && !showDriverArriving && !showFindingDriver &&
        <HomeNavButton isMainScreen={false}/>
      }
      <View style={{width: "100%", height: "100%"}}>
        <MapView
          style={{width: "100%", height: "100%"}}
          provider={PROVIDER_GOOGLE}
          initialRegion={{
            latitude: -26.2047652,
            longitude: 28.0412399,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
          showsUserLocation
          customMapStyle={mapCustomStyling}
        >
            <MapViewDirections
              origin={{ latitude: originText.details.geometry.location.lat, longitude: originText.details.geometry.location.lng }}
              destination={{ latitude: destinationText.details.geometry.location.lat, longitude: destinationText.details.geometry.location.lng }}
              apikey={""}
              strokeWidth={4}
              onReady={({ distance, duration, }) => {
                // Note: distance returned in kilometers and duration in minutes.
              }}
            />
        </MapView>
      </View>

      {/* Confirm Trip */}
      { showConfirmTrip && (
        <View style={styles.confirmTrip} >
          <View style={styles.tripConfirm__infoContainer}>
            <Text style={styles.tripConfirm__smallHeading}>From</Text>
            <Text style={styles.tripConfirm__locationText}>{originText.details.vicinity}</Text>
            {/* <Text style={styles.tripConfirm__smallHeading}>To</Text>
            <Text style={styles.tripConfirm__locationText}>{destinationText.details.vicinity}</Text> */}
            {/* todo come back here */}
            <Text style={styles.tripConfirm__smallHeading}>Price</Text>
            <Text style={styles.tripConfirm__priceText}>R {tripPrice && tripPrice}</Text>
            <Text style={styles.tripConfirm__smallHeading}>Vehicle</Text>
            <Text style={styles.tripConfirm__priceText}>passenger</Text>
          </View>
          <TouchableOpacity
            style={styles.trip_confirm__button}
            onPress={() => {
              requestTrip()
            }}
          >
            <Text style={styles.tripConfirm__buttonText}>Confirm trip</Text>
          </TouchableOpacity>
        </View>
      )}

      { showFindingDriver && (
        <View style={styles.confirmTrip}>
          <View style={styles.tripConfirm__infoContainer}>
            <Text style={styles.tripConfirm__locationText}>Finding available drivers...</Text>
          </View>
          <Loaders />
          <TouchableOpacity
            style={styles.trip_confirm__button}
            onPress={() => {
              // todo come back here check if the navigation is used properly
              navigation.navigate('HomeScreen')
            }}
          >
            <Text style={styles.tripConfirm__buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Driver is coming */}
      { showDriverArriving && 
        acceptedTripInfo && (
        <View style={styles.showDriverArriving}>
          <TouchableOpacity
            style={styles.driver_info__container}
            onPress={() => {
              console.log("going to the drivers profile")
            }}
          >
            <Image
              source={getImage()}
              style={styles.image}
            />
            <Text>{acceptedTripInfo.driverName}</Text>
          </TouchableOpacity>
          <View style={styles.tripConfirm__infoContainer}>
            <Text style={styles.tripConfirm__locationText}>Driver is arriving in 12 min</Text>
            <Text style={styles.tripConfirm__smallHeading}>Plate</Text>
            {/* come back here */}
            <Text style={styles.tripConfirm__priceText}>{acceptedTripInfo.numberPlate}</Text>
            <Text style={styles.tripConfirm__smallHeading}>Vehicle</Text>
            <Text style={styles.tripConfirm__priceText}>{acceptedTripInfo.vehicleName}</Text>
            <Text style={styles.tripConfirm__smallHeading}>Type</Text>
            <Text style={styles.tripConfirm__priceText}>{acceptedTripInfo.type}</Text>
            <Text style={styles.tripConfirm__smallHeading}>Color</Text>
            <Text style={styles.tripConfirm__priceText}>{acceptedTripInfo.vehicleColor}</Text>
          </View>

          <View style={styles.tripConfirm__infoContainer}>
            <Text style={styles.tripConfirm__smallHeading}>Contact driver</Text>
          </View>

          {/* add chat or call driver */}
          <View style={styles.contact_driver__container}>
            <TouchableOpacity 
              style={styles.contact_driver__button} 
              onPress={() => {}}
            >
              <MaterialIcons
                name="chat"
                size={21}
                color="black"
              />
              <Text style={styles.tripConfirm__buttonText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.contact_driver__button} 
              onPress={() => {}}
            >
              <MaterialIcons
                name="call"
                size={21}
                color="black"
              />
              <Text style={styles.tripConfirm__buttonText}>Chat</Text>
            </TouchableOpacity>
          </View>
            
          <TouchableOpacity
            style={styles.trip_confirm__button}
            onPress={() => {
              // todo come back here check if the navigation is used properly
              navigation.navigate('HomeScreen')
            }}
          >
            <Text style={styles.tripConfirm__buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}


      {/* Driver has arrived */}
      { showDriverHasArrived && 
        acceptedTripInfo && (
        <View style={styles.showDriverArriving}>
          <TouchableOpacity
            style={styles.driver_info__container}
            onPress={() => {
              console.log("going to the drivers profile")
            }}
          >
            <Image
              source={getImage()}
              style={styles.image}
            />
            <Text>{acceptedTripInfo.driverName}</Text>
          </TouchableOpacity>
          <View style={styles.tripConfirm__infoContainer}>
            <Text style={styles.tripConfirm__locationText}>Driver has arrived</Text>
            <Text style={styles.tripConfirm__smallHeading}>Plate</Text>
            {/* come back here */}
            <Text style={styles.tripConfirm__priceText}>{acceptedTripInfo.numberPlate}</Text>
            <Text style={styles.tripConfirm__smallHeading}>Vehicle</Text>
            <Text style={styles.tripConfirm__priceText}>{acceptedTripInfo.vehicleName}</Text>
            <Text style={styles.tripConfirm__smallHeading}>Type</Text>
            <Text style={styles.tripConfirm__priceText}>{acceptedTripInfo.type}</Text>
            <Text style={styles.tripConfirm__smallHeading}>Color</Text>
            <Text style={styles.tripConfirm__priceText}>{acceptedTripInfo.vehicleColor}</Text>
          </View>

          <View style={styles.tripConfirm__infoContainer}>
            <Text style={styles.tripConfirm__smallHeading}>Contact driver</Text>
          </View>

          {/* add chat or call driver */}
          <View style={styles.contact_driver__container}>
            <TouchableOpacity 
              style={styles.contact_driver__button} 
              onPress={() => {}}
            >
              <MaterialIcons
                name="chat"
                size={21}
                color="black"
              />
              <Text style={styles.tripConfirm__buttonText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.contact_driver__button} 
              onPress={() => {}}
            >
              <MaterialIcons
                name="call"
                size={21}
                color="black"
              />
              <Text style={styles.tripConfirm__buttonText}>Chat</Text>
            </TouchableOpacity>
          </View>
            
          <TouchableOpacity
            style={styles.trip_confirm__button}
            onPress={() => {
              // todo come back here check if the navigation is used properly
              navigation.navigate('HomeScreen')
            }}
          >
            <Text style={styles.tripConfirm__buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  )
}

export default ConfirmOrderScreen