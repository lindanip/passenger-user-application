import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from './styles'
import Icon from '@expo/vector-icons/MaterialCommunityIcons'
import { Header } from '../../components'

import { getAllTrips } from '../../utils/api'
import TripsSkeletonLoading from '../../components/TripSekeletonLoading' //todo

const MyTripsScreen = ({ navigation }) => {

  const [ data, setData ] = useState(null)

  useEffect(() => {
    const get = async () => {
      const trips =  await getAllTrips()

      console.log("trips",trips)
      setData(trips)
    }
    get();
    
  }, [])
  
  return (
    <SafeAreaView style={{ width: "100%", height: "100%", backgroundColor: "rgb(247, 127, 0)" }}>
      <Header />
      <ScrollView style={{ borderRadius: 9 }}>

        <View style={{ borderRadius: 9,backgroundColor: "white", height: 900 }}>
          {
            !data ? (
              <TripsSkeletonLoading />
            ) :
            (<>
              {
                data.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => navigation.navigate('TripScreen', {
                      item
                    })}
                    style={[ styles.container, {
                      backgroundColor: "white"
                    }]}
                  >
                    {/* <Icon
                      name="truck-delivery-outline"
                      size={15}
                      style={styles.linkIcon}
                    /> */}
                    <View>
                      <Text style={styles.linkText}>{item.dateTime}</Text>
                      <Text style={styles.linkText}>{item.destinationName}</Text>
                    </View>
                    
                  </TouchableOpacity>
                ))
              }
            </>)
          }
        </View>
      </ScrollView>
    </SafeAreaView>    
  )
}

export default MyTripsScreen