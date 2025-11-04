import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList, TextInput, Alert, Image, TouchableOpacity } from 'react-native';
import { auth, db } from '../../firebaseConfig'; 
import { signOut, updateProfile } from 'firebase/auth';
import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';

const ProfileScreen = ({ navigation }) => {
  const user = auth.currentUser;
  const [name, setName] = useState(user?.displayName || '');
  const [editing, setEditing] = useState(false);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) return;

   
    const fetchBookings = async () => {
      try {
        const q = query(collection(db, 'bookings'), where('uid', '==', user.uid));
        const snapshot = await getDocs(q);
        const bookingList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBookings(bookingList);
      } catch (err) {
        console.log('Error fetching bookings:', err);
      }
    };

    fetchBookings();
  }, [user]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace('SignIn'); 
    } catch (err) {
      Alert.alert('Logout Error', err.message);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Name cannot be empty.');
      return;
    }
    try {
      await updateProfile(user, { displayName: name });
      Alert.alert('Success', 'Profile updated!');
      setEditing(false);
    } catch (err) {
      Alert.alert('Update Error', err.message);
    }
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.profileContainer}>
        <Image 
          source={require('../../assets/Images/default-avatar.png')} 
          style={styles.avatar} 
        />
        {editing ? (
          <TextInput 
            style={styles.input} 
            value={name} 
            onChangeText={setName} 
          />
        ) : (
          <Text style={styles.name}>{user?.displayName || 'No Name'}</Text>
        )}
        <Text style={styles.email}>{user?.email}</Text>

        {editing ? (
          <Button title="Save" onPress={handleSave} />
        ) : (
          <Button title="Edit Profile" onPress={() => setEditing(true)} />
        )}
      </View>

     
      <Text style={styles.sectionTitle}>My Bookings</Text>
      {bookings.length === 0 ? (
        <Text style={{ textAlign: 'center' }}>No bookings yet.</Text>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.bookingCard}>
              <Text style={styles.bookingHotel}>{item.hotelName}</Text>
              <Text>{`Check-in: ${item.checkIn}`}</Text>
              <Text>{`Check-out: ${item.checkOut}`}</Text>
            </View>
          )}
        />
      )}

     
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  profileContainer: { alignItems: 'center', marginBottom: 30 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 20, fontWeight: 'bold' },
  email: { fontSize: 16, color: '#666' },
  input: { borderWidth: 1, borderColor: '#ccc', width: 200, padding: 5, marginBottom: 10, textAlign: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  bookingCard: { padding: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, marginBottom: 10 },
  bookingHotel: { fontWeight: 'bold', fontSize: 16 },
  logoutButton: { marginTop: 20, backgroundColor: '#FF3B30', padding: 15, borderRadius: 10, alignItems: 'center' },
  logoutText: { color: '#fff', fontWeight: 'bold' },
});

export default ProfileScreen;
