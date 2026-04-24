import { View, Text, Pressable, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import VehicleTypeRow from '../VehicleTypeRow'

import { getAvailableVehicles } from '../../utils/api'


const VehicleTypes = ({
  originText,
  destinationText,
  onPress,
  isSelected,
  setIsSelected
}) => {
  const [ data, setData ] = useState(null)
  
  const origin1 = { 
    latitude: originText.details.geometry.location.lat,
    longitude: originText.details.geometry.location.lng
  }

  const destination1 = { 
    latitude: destinationText.details.geometry.location.lat,
    longitude: destinationText.details.geometry.location.lat
  }

  useEffect(() => {
    const get = async () => {
      const trips =  await getAvailableVehicles()
      setData(trips)
    }
    get();
    
  }, [])

  return (
    <View
      style={{
        position: "absolute",
        height: "60%",
        margin: "3%",
        borderRadius: 9,
        backgroundColor: "red"
      }}>
      <ScrollView>
        <View>
          { data != null &&
              data.map(item =>
                <VehicleTypeRow
                  key={item.id}
                  type={item.name.replace("_", " ")}
                  isSelected={item.id == isSelected ? true : false}
                  onPress={() => setIsSelected(item.id)}
                  item={item}
                />
              )
          }
        </View>
      </ScrollView>
      <Pressable
        onPress={() => onPress()}
        style={{
          padding: 18,
          margin: 3,

          borderRadius: 9,
          alignItems: 'center',
          
          backgroundColor: "rgb(247, 127, 0)" 
        }}
      >
        <Text style={{color: 'white', fontWeight: 'bold'}}>
          Confirm trip
        </Text>
      </Pressable>
    </View>
  )
}

export default VehicleTypes