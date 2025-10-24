import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';


export default function MapScreen() 
{
  const [location, setLocation] = useState(null);
  
  useEffect(() => 
    {
    (async () => 
      {
      let {status} = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') 
        {
        return; 
      }

      
      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);

    })();
  }, 
  []
); 



  if (!location) 
    {
    return null;
  }



  return (
    <MapView
      style={styles.map}
      scrollEnabled={false} 
      initialRegion={{
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.005, 
        longitudeDelta: 0.005,
      }}
    >
      
      <Marker
        coordinate={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        }}
      />
    </MapView>
  );

}



const styles = StyleSheet.create(
  {
  map: 
  {
    width: '100%',
    height: '100%',
  },
}
);