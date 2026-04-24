import { View, Text, SafeAreaView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete' // back here

import styles from './styles'
import { useNavigation } from '@react-navigation/native'
import { Header } from '../../components'
import PlacesRowItem from './PlacesRowItem'
import { updateUser } from '../../utils/api'

const EditAddressScreen = () => {
  const [ originText, setOriginText ] = useState(null)

  const navigation = useNavigation()

  const addNewLoaction = async () => {
    const res = await updateUser({ originText });
  }

  return (
    <SafeAreaView style={{ width: "100%", height: "100%", backgroundColor: "rgb(247, 127, 0)" }}>
      <Header isMainScreen={false}/>

      <View style={styles.container}>
        <GooglePlacesAutocomplete
          placeholder='My Location'
          onPress={(data, details) => {
            // 'details' is provided when fetchDetails = true
            setOriginText({ data: details })
          }}
          query={{
            key: '',
            language: 'en',
          }}

          suppressDefaultStyles
          styles={{
            container: styles.googlePlacesContainer,
            listView: styles.googlePlacesListView,
          }}
          enablePoweredByContainer={false}
          fetchDetails
          renderRow={(data) => <PlacesRowItem data={data} />}
          renderDescription={(data) => data.description || data.vicinity}
        />

        <TouchableOpacity
          style={styles.confirmButton}
          onPress={() => addNewLoaction()}
        >
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default EditAddressScreen

    