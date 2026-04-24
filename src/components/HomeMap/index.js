import { View, Text, StyleSheet, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import { mapCustomStyling } from './customMapStyling.js'

import * as Location from 'expo-location'

import data from './data'

const HomeMap = () => {
  const [location, setLocation] = useState(null)
  const [errorMsg, setErrorMsg] = useState(null)

  const getImage = (type) => {
    if (type == 'bakkie')
      return require('../../../assets/pngs/star.png')
    else if (type == 'passenger')
      return require('../../../assets/pngs/star.png')
    else if (type == 'passenger')
      return require('../../../assets/pngs/star.png')
    else if (type == 'passenger')
      return require('../../../assets/pngs/star.png')
  }

  useEffect(() => {
    (async () => {
      
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('an erro regarding the live location')
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location.coords);
    })();
  }, []);

  console.log('Location;;\n', location)

  return (
    <View>
      { location &&
        <MapView
          provider={PROVIDER_GOOGLE}
          style={{width: "100%", height: "100%"}}
          customMapStyle={mapCustomStyling}

          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421
          }}
        >
          {data.map(item => (
            <Marker
              key={item.id}
              coordinate={{
                latitude: item.latitude,
                longitude: item.longitude
              }}
            >
              <Image
                style={{
                  width: 20,
                  height: 20,
                  resizeMode: 'contain',
                }}
                source={getImage(item.name)}
              />
            </Marker>
          ))}
        </MapView>
      }
    </View>
  )
}

export default HomeMap

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});

// import { View, Text, Image } from 'react-native'
// import React, { useEffect, useState } from 'react'
// // import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps' //todo

// import styles from './styles'
// import data from './data'
// import { mapCustomStyling } from './customMapStyling.js'

// // import Geolocation from '@react-native-community/geolocation'; // todocomeback


// const HomeMap = ({ width, height }) => {

//   const [ initialRegion, setInitialRegion ] = useState(undefined)

//   const getImage = (type) => {
//   }

//   // useEffect(() => {
//   //   Geolocation.getCurrentPosition(info => {
//   //     setInitialRegion(info.coords)
//   //   })
//   // }, [])
 
//   return (
//     <View
//       style={[styles.mapContainer, { height: height }]}
//     >
//       {/* {
//         initialRegion &&
//         <MapView
//           style={{width: "100%", height: "100%"}}
//           provider={PROVIDER_GOOGLE}
//           initialRegion={{
//             latitude: initialRegion.latitude,
//             longitude: initialRegion.longitude,
//             latitudeDelta: 0.0922,
//             longitudeDelta: 0.0421
//           }}
//           showsUserLocation={true}
//           // onLongPress={(res) => {}}
//           customMapStyle={mapCustomStyling}
//         >
//           {data.map(item => (
//             <Marker
//               key={item.id}
//               coordinate={{
//                 latitude: item.latitude,
//                 longitude: item.longitude
//               }}
//             >
//               <Image
//                 style={{
//                   width: 20,
//                   height: 20,
//                   resizeMode: 'contain',
//                 }}
//                 source={getImage(item.name)}
//               />
//             </Marker>
//           ))}
//         </MapView>
//       } */}
//     </View>
//   )
// }

// export default HomeMap