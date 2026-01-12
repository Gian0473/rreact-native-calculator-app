import { Platform, StatusBar, View } from 'react-native'

import React from 'react'
import { Slot } from 'expo-router';
import { useFonts } from 'expo-font';

import { globalStyles } from '@/styles/global-styles';

import * as NavigationBar from 'expo-navigation-bar';

// Configurar la barra de navegación en Android

const isAndroid = Platform.OS === 'android';

if (isAndroid) {
 NavigationBar.setBackgroundColorAsync('black');
}


const RootLayout = () => {

 const [loaded] = useFonts({
  'SpaceMono-Regular': require('../assets/fonts/SpaceMono-Regular.ttf'),
 });


 if (!loaded) {
  return null;
 }

 return (

  <View style={globalStyles.Background}>
   <Slot />

   <StatusBar barStyle="light-content" />
  </View>

 );
}

export default RootLayout;