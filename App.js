import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Import your JavaScript screen files
import CalculatorScreen from './screens/calculator';
import MapScreen from './screens/map';
import SurpriseScreen from './screens/surprise';

const Tab = createMaterialTopTabNavigator();

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <NavigationContainer>
        <Tab.Navigator
          tabBarPosition="bottom"
          screenOptions={{
            tabBarShowLabel: false,
            tabBarIndicatorStyle: {
              height: 0,
            },
            tabBarStyle: {
              height: 0,
            },
          }}
        >
          <Tab.Screen name="Calculator" component={CalculatorScreen} />
          <Tab.Screen name="Map" component={MapScreen} />
          <Tab.Screen name="Surprise" component={SurpriseScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});