import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function HotelCard({ hotel, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={hotel.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{hotel.name}</Text>
        <Text style={styles.location}>{hotel.location}</Text>
        <Text style={styles.price}>${hotel.price} / night</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, overflow: 'hidden', marginBottom: 15 },
  image: { width: '100%', height: 150 },
  info: { padding: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  location: { fontSize: 14, color: '#555', marginVertical: 5 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#333' },

  image: {
    width: '100%',
    height: 150,
  },
  info: {
    padding: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  location: {
    fontSize: 14,
    color: '#555',
    marginVertical: 3,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  rating: {
    fontSize: 14,
    color: '#f1c40f',
    marginTop: 5,
  },
});
