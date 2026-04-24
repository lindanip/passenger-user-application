import { View, Text } from 'react-native'
import React from 'react'
import styles from './styles'
import Loaders from '../Loaders'

const TripsSkeletonLoading = () => {
  return (
    <View style={styles.container}>
      <Loaders />
    </View>
  )
}

export default TripsSkeletonLoading