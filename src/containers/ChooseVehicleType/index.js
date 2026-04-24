import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { HomeNavButton, VehicleTypeRow } from '../../components'
import styles from './styles'
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps' //todo
import { getAvailableVehicles, getTripPrice } from '../../utils/api'
import MapViewDirections from 'react-native-maps-directions' //todo
import { mapCustomStyling } from '../../components/HomeMap/customMapStyling.js'

const ChooseVehicleType = ({ route, navigation }) => {
  const [ isSelected, setIsSelected ] = useState(null)
  const { originText, destinationText } = route.params

  const [ tripDistance, setTripDistance ] = useState(null)
  const [ tripDuration, setTripDuration ] = useState(null)
  const [ data, setData ] = useState(null)


  const onPress = () => {
    navigation.navigate('ConfirmOrderScreen', {
      isSelected,
      originText,
      destinationText,
      // todo make sure the state ! null
      tripDuration,
      tripDistance
    })
  }

  useEffect(() => {
    const get = async () => {
      const trips =  await getAvailableVehicles()
      setData(trips)
    }
    get();
    
  }, [tripDistance])

  return (
    <SafeAreaView style={{ width: "100%", height: "100%" }}>
      <HomeNavButton isMainScreen={false}/>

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
                setTripDistance(distance)
                setTripDuration(duration)
              }}
            />
        </MapView>
      </View>

      {/* comeback here to change the styling name */}
      <View style={styles.confirmTrip} >
        <ScrollView>
          <View>
            { 
              tripDistance && tripDuration &&
              data != null &&
                data.map(item =>
                  <VehicleTypeRow
                    key={item.id}
                    vehicleId={item.id}
                    type={item.name.replace("_", " ")}
                    isSelected={item.id == isSelected ? true : false}
                    onPress={() => setIsSelected(item.id)}
                    item={item}
                    tripDistance={tripDistance}
                    tripDuration={tripDuration}
                  />
                )
            }
          </View>
        </ScrollView>
        <TouchableOpacity
          style={styles.trip_confirm__button}
          onPress={() => {
            onPress()
          }}
        >
          <Text style={styles.tripConfirm__buttonText}>Confirm trip</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  )
}

export default ChooseVehicleType