import { View, Text, Pressable, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from './styles.js'
import { getTripPrice } from '../../utils/api.js'


const VehicleTypeRow = (props) => {
  const { type, onPress, isSelected, tripDuration, tripDistance, vehicleId } = props

  const [ tripPrice, setTripPrice ] = useState(null)
  
  useEffect(() => {
    const get = async () => {
      if (tripDistance) {
        console.log("tripDistance::, k", tripDistance,"type",  vehicleId)

        try {
          const priceData =  await getTripPrice({
            selectVehicle: vehicleId,
            tripDuration,
            tripDistance
          })

          console.log("price_datrtyfuia\n", priceData.data)
          setTripPrice(priceData.data.price)
        }
        catch (error) {
          console.log("errorhh");
        }
      }
    }
    get();
    
  }, [])

  const getImage = () => {
    return require('../../../assets/images/1.jpg')
  }

  return (
    <Pressable
      onPress={onPress}
      style={[ styles.container, {
        backgroundColor: isSelected ? "rgb(200, 200, 200)" : "rgb(243, 243, 243)"
      }]}
    >
      <Image 
        source={getImage()}
        style={styles.image}
      />
      <View style={styles.middleContainer}>
        <Text style={styles.type}>
          {type}
        </Text>
        <Text style={styles.time}>
          3 mins away**
        </Text>
      </View>
      <View style={styles.rightContainer}>
        <Text>R {tripPrice}</Text>
      </View>

    </Pressable>
  )
}

export default VehicleTypeRow