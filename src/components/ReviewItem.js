import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ReviewCard({ review }) {
  return (
    <View style={styles.card}>
      <Text style={styles.user}>{review.user}</Text>
      <Text style={styles.rating}>⭐ {review.rating}</Text>
      <Text style={styles.comment}>{review.comment}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  user: {
    fontWeight: 'bold',
    marginBottom: 3,
  },
  rating: {
    color: '#f1c40f',
    marginBottom: 3,
  },
  comment: {
    color: '#555',
  },
});
