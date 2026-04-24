import { View, Text, Linking, SafeAreaView } from 'react-native'
import React, { useEffect } from 'react'
import { Header } from '../../components'

const HelpScreen = () => {
  useEffect(() => {
    Linking.openURL("https://www.zendesk.com")
  }, [])

  return (
    <SafeAreaView style={{ width: "100%", height: "100%", backgroundColor: "rgb(247, 127, 0)" }}>
      <Header />
      {/* <Text>HelpScreen</Text> */}
    </SafeAreaView>
  )
}

export default HelpScreen