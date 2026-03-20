// VehicleDetail.js
import React from 'react';
import { View, StyleSheet, Image, Text } from 'react-native';

const VehicleDetail = ({ route }) => {
  const { vehicle } = route.params; // Obtener el vehículo pasado como parámetro

  return (
    <View style={styles.container}>
      <Image source={{ uri: vehicle.img }} style={styles.image} />
      <Text style={styles.title}>{vehicle.nombre} {vehicle.modelo}</Text>
      <Text>Año: {vehicle.año}</Text>
      <Text>Marca: {vehicle.marca}</Text>
      <Text>Tipo: {vehicle.tipo}</Text>
      <Text>Cilindros: {vehicle.cilindraje}</Text>
      <Text>Puertas: {vehicle.puertas}</Text>
      <Text>Combustible: {vehicle.combustible}</Text>
      <Text>Precio: ${vehicle.precio} MXN</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});

export default VehicleDetail;