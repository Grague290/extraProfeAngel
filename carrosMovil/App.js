// App.js
import React, { useEffect, useState, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, StyleSheet, ScrollView, Image, Button } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import VehicleDetail from './VehicleDetail'; 

const Stack = createStackNavigator();

const App = () => {
  const [vehicles, setVehicles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const vehiclesPerPage = 10;
  const scrollViewRef = useRef();

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch('http://192.168.1.73:3000/api/cars'); // Recordar Cambiar IP
        const data = await response.json();
        setVehicles(data);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
      }
    };

    fetchVehicles();
  }, []);

  const indexOfLastVehicle = currentPage * vehiclesPerPage;
  const indexOfFirstVehicle = indexOfLastVehicle - vehiclesPerPage;
  const currentVehicles = vehicles.slice(indexOfFirstVehicle, indexOfLastVehicle);

  const nextPage = () => {
    if (currentPage < Math.ceil(vehicles.length / vehiclesPerPage)) {
      setCurrentPage(currentPage + 1);
      scrollToTop();
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      scrollToTop();
    }
  };

  const scrollToTop = () => {
    scrollViewRef.current.scrollTo({ y: 0, animated: true });
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home">
          {({ navigation }) => (
            <View style={styles.container}>
              <ScrollView ref={scrollViewRef}>
                {currentVehicles.map((vehicle, index) => (
                  <Card key={index} style={styles.card} onPress={() => navigation.navigate('VehicleDetail', { vehicle })}>
                    <Card.Content>
                      <Image source={{ uri: vehicle.img }} style={styles.image} />
                      <Title>{vehicle.nombre} {vehicle.modelo}</Title>
                      <Paragraph>Año: {vehicle.año}</Paragraph>
                      <Paragraph>Marca: {vehicle.marca}</Paragraph>
                      <Paragraph>Tipo: {vehicle.tipo}</Paragraph>
                      <Paragraph>Precio: ${vehicle.precio} MXN</Paragraph>
                    </Card.Content>
                  </Card>
                ))}
              </ScrollView>
              <View style={styles.pagination}>
                <Button title="Anterior" onPress={prevPage} />
                <Button title="Siguiente" onPress={nextPage} />
              </View>
            </View>
          )}
        </Stack.Screen>
        <Stack.Screen name="VehicleDetail" component={VehicleDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
});

export default App;