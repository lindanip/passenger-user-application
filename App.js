import 'react-native-gesture-handler'
import React, { useEffect, useState } from 'react'
import AppNavigation from './src/navigation'

import { Amplify } from 'aws-amplify';
import awsconfig from './src/aws-exports';
// import * as SplashScreen from 'expo-splash-screen'
import { AuthProvider, AppProvider, WebsocketProvider } from './src/context'

// SplashScreen.preventAutoHideAsync()
Amplify.configure(awsconfig);


export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Artificially delay for two seconds to simulate a slow loading experience
        // await new Promise(resolve => setTimeout(resolve, 5000));
      } catch (e) {
        console.warn(e);
      } finally {
        // Tell the application to render
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  // useEffect(() => {
  //   const onLayoutRootView = async () => {
  //     if (appIsReady) await SplashScreen.hideAsync()
  //   }

  //   onLayoutRootView()
  // }, [appIsReady])
  

  if (!appIsReady) {
    return null;
  }

  return (
    <AuthProvider>
      <WebsocketProvider>
        <AppNavigation />
      </WebsocketProvider>
    </AuthProvider>
  )
}