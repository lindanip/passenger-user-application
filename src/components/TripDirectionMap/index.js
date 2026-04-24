import { View } from 'react-native'
import React from 'react'
// import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps' // todo
// import MapViewDirections from 'react-native-maps-directions' // todo

import styles from './styles'
// import { mapCustomStyling } from '../HomeMap/customMapStyling'

const TripDirectionMap = ({ originText, destinationText }) => {

  const origin1 = { 
    latitude: originText.details.geometry.location.lat,
    longitude: originText.details.geometry.location.lng
  }

  const destination1 = { 
    latitude: destinationText.details.geometry.location.lat,
    longitude: destinationText.details.geometry.location.lat
  }

  console.log("\ndestination1\n", destination1, "\norgin1\n", origin1)
  return (
    <View
      style={styles.mapContainer}
    >
      {/* <MapView
        style={{width: "100%", height: "100%"}}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: origin1.latitude,
          longitude: origin1.longitude
        }}
        showsUserLocation
        customMapStyle={mapCustomStyling}
      >
        <MapViewDirections
          origin={origin1}
          destination={destination1}
          apikey={}
          strokeWidth={6}
          strokeColor='red'
        />
        <Marker
          coordinate={origin1}
          title='Home'
        />
        <Marker
          coordinate={destination1}
          title='dest'
        />
      </MapView> */}
    </View>
  )
}

export default TripDirectionMap