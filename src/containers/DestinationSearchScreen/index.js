import { View, SafeAreaView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete' // todo

import styles from './styles'
import PlacesRowItem from './PlacesRowItem'
import { useNavigation } from '@react-navigation/native'
import { Header, HomeNavButton } from '../../components'

const DestinationSearchScreen = () => {
  const [ originText, setOriginText ] = useState(null)
  const [ destinationText, setDestinationText ] = useState(null)

  const navigation = useNavigation()

  useEffect(() => {
    if (originText && destinationText)
      navigation.navigate('ChooseVehicleType', {
        originText,
        destinationText
      })

  }, [originText, destinationText])

  return (
    <SafeAreaView style={{ width: "100%", height: "100%", backgroundColor: "rgb(247, 127, 0)" }}>
      <Header isMainScreen={false} />
      <View style={styles.container}>
        <GooglePlacesAutocomplete
          placeholder='My Location'
          onPress={(data, details) => {
            // console.log('Pandemic::\n', data, '\ns\n',details);
            setOriginText({ details })
          }}
          suppressDefaultStyles
          styles={{
            container: styles.googlePlacesContainer,
            listView: styles.googlePlacesListView,
          }}
          query={{
            key: '',
            language: 'en',
          }}

          enablePoweredByContainer={false}

          fetchDetails
          renderRow={(data) => {
            // console.log("This is where the problem is\n", data)
            return (<PlacesRowItem data={data} />)
          }}
          renderDescription={(data) => data.description || data.vicinity}

          predefinedPlaces={[
            {
              description: "Home",
              geometry: {
                location: {
                  lat: " 37.78613900000001",
                  long: "-122.405723"
                }
              }
            }
          ]}
        />

        <GooglePlacesAutocomplete
          placeholder='Destination'
          onPress={(data, details = null) => {
            // 'details' is provided when fetchDetails = true
            setDestinationText({ details })
          }}
          query={{
            key: '',
            language: 'en',
          }}

          suppressDefaultStyles
          enablePoweredByContainer={false}
          styles={{
            container: styles.googlePlacesContainerSecond,
            listView: styles.googlePlacesListViewTwo,
          }}
          fetchDetails
          // currentLocation={true}
          renderRow={(data) => <PlacesRowItem data={data} />}
          renderDescription={(data) => data.description || data.vicinity}
        />
      </View>
    </SafeAreaView>
  )
}

export default DestinationSearchScreen

    

// import { View, SafeAreaView } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete' // todo

// import styles from './styles'
// import PlacesRowItem from './PlacesRowItem'
// import { useNavigation } from '@react-navigation/native'
// import { Header, HomeNavButton } from '../../components'

// const DestinationSearchScreen = () => {
//   const [ originText, setOriginText ] = useState(null)
//   const [ destinationText, setDestinationText ] = useState(null)

//   const navigation = useNavigation()

//   useEffect(() => {
//     if (originText && destinationText)
//       navigation.navigate('ChooseVehicleType', {
//         originText,
//         destinationText
//       })

//   }, [originText, destinationText])

//   return (
//     <SafeAreaView style={{ width: "100%", height: "100%", backgroundColor: "rgb(247, 127, 0)" }}>
//       <Header isMainScreen={false} />
//       <View style={styles.container}>
//         <GooglePlacesAutocomplete
//           placeholder='My Location'
//           onPress={(data, details) => {
//             // 'details' is provided when fetchDetails = true
//             console.log('Pandemic::\n', data, '\ns\n',details);
//             setOriginText({ details })

//           }}
//           query={{
//             key: 'AIzaSyD_Z9z3ABPvO4g9MLP9OfQWMAeT5Mz3li0',
//             language: 'en',
//           }}

//           suppressDefaultStyles
//           styles={{
//             container: styles.googlePlacesContainer,
//             listView: styles.googlePlacesListView,
//           }}
//           enablePoweredByContainer={false}
//           // currentLocation={true}
//           // currentLocationLabel='My current location'

//           fetchDetails
//           renderRow={(data) => <PlacesRowItem data={data} />}
//           renderDescription={(data) => data.description || data.vicinity}

//           predefinedPlaces={[
//             {
//               description: "Home",
//               geometry: {
//                 location: {
//                   lat: " 37.78613900000001",
//                   long: "-122.405723"
//                 }
//               }
//             }
//           ]}
//         />
//         <GooglePlacesAutocomplete
//           placeholder='Destination'
//           onPress={(data, details = null) => {
//             // 'details' is provided when fetchDetails = true
//             setDestinationText({ details })
//           }}
//           query={{
//             key: 'AIzaSyD_Z9z3ABPvO4g9MLP9OfQWMAeT5Mz3li0',
//             language: 'en',
//           }}

//           suppressDefaultStyles
//           enablePoweredByContainer={false}
//           styles={{
//             container: styles.googlePlacesContainerSecond,
//             listView: styles.googlePlacesListViewTwo,
//           }}
//           fetchDetails
//           currentLocation={true}
//           renderRow={(data) => <PlacesRowItem data={data} />}
//           renderDescription={(data) => data.description || data.vicinity}
//         />
//       </View>
//     </SafeAreaView>
//   )
// }

// export default DestinationSearchScreen

    