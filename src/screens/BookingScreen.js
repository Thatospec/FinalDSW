
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import DatePickerInput from '../components/DatePickerInput';
import { db } from '../../firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';

export default function BookingScreen({ navigation, route }) {
  const { user } = useAuth();
  const hotel = route?.params?.hotel || { id: 'unknown', name: 'Hotel', price: 100 };

  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(new Date(Date.now() + 24 * 60 * 60 * 1000));
  const [rooms, setRooms] = useState('1');
  const [loading, setLoading] = useState(false);

  const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
  const pricePerNight = hotel.price || 100;
  const total = nights * pricePerNight * (parseInt(rooms, 10) || 1);

  async function handleBooking() {
    if (checkOut <= checkIn) {
      Alert.alert('Invalid dates', 'Check-out must be after check-in');
      return;
    }
    const roomsNum = parseInt(rooms, 10);
    if (!roomsNum || roomsNum < 1) {
      Alert.alert('Invalid rooms', 'Please enter at least 1 room');
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        uid: user?.uid || null,
        hotelId: hotel.id,
        hotelName: hotel.name,
        checkIn: checkIn.toISOString(),
        checkOut: checkOut.toISOString(),
        nights,
        rooms: roomsNum,
        total,
        createdAt: new Date().toISOString(),
      });
      Alert.alert('Booking saved', 'Your booking has been saved successfully.');
      navigation.navigate('MainTabs', { screen: 'Profile' });
    } catch (err) {
      console.error('Booking error', err);
      Alert.alert('Error', 'Could not save booking. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Book: {hotel.name}</Text>

      <Text style={styles.label}>Check-in</Text>
      <DatePickerInput value={checkIn} onChange={setCheckIn} minimumDate={new Date()} />

      <Text style={styles.label}>Check-out</Text>
      <DatePickerInput value={checkOut} onChange={setCheckOut} minimumDate={new Date(checkIn.getTime() + 24 * 60 * 60 * 1000)} />

      <Text style={styles.label}>Rooms</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={rooms}
        onChangeText={setRooms}
        placeholder="Number of rooms"
      />

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Nights: {nights}</Text>
        <Text style={styles.summaryText}>Price/night: ${pricePerNight}</Text>
        <Text style={styles.summaryText}>Total: ${total}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleBooking} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Saving...' : 'Confirm Booking'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 6,
  },
  summary: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 6,
  },
  summaryText: {
    fontSize: 14,
    marginBottom: 6,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
