import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import HotelCard from '../components/HotelCard';

const sampleHotels = [
  { 
    id: '1', 
    name: 'Hotel Sunshine', 
    location: 'Cape Town', 
    rating: 4.5, 
    price: 120, 
    image: require('../../assets/Images/06-Explore Page/Rectangle 783.png'),
    reviews: 128
  },
  { 
    id: '2', 
    name: 'Ocean View', 
    location: 'Durban', 
    rating: 4.0, 
    price: 90, 
    image: require('../../assets/Images/06-Explore Page/Rectangle 784.png'),
    reviews: 89
  },
  { 
    id: '3', 
    name: 'Mountain Lodge', 
    location: 'Drakensberg', 
    rating: 4.7, 
    price: 150, 
    image: require('../../assets/Images/06-Explore Page/Rectangle 785.png'),
    reviews: 235
  },
];

const ExploreScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: '1', name: 'All', icon: require('../../assets/Images/06-Explore Page/Group 10117.png') },
    { id: '2', name: 'Recommended', icon: require('../../assets/Images/06-Explore Page/Group 10118.png') },
    { id: '3', name: 'Popular', icon: require('../../assets/Images/06-Explore Page/Group 10127.png') }    ,
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={require('../../assets/Images/LOGO/120x120.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'Profile' })}>
          <Image 
            source={require('../../assets/Images/06-Explore Page/profile-1 copy.png')}
            style={styles.profileIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.welcomeText}>Find your perfect stay</Text>

      <View style={styles.searchContainer}>
        <Image 
          source={require('../../assets/Images/06-Explore Page/search.png')}
          style={styles.searchIcon}
          resizeMode="contain"
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search hotels"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity 
              key={category.id} 
              style={styles.categoryButton}
            >
              <Image source={category.icon} style={styles.categoryIcon} />
              <Text style={styles.categoryText}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={sampleHotels}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HotelCard
            hotel={item}
            onPress={() => navigation.navigate('HotelDetails', { hotel: item })}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.hotelList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  logo: {
    width: 120,
    height: 40
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333'
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    padding: 10,
    marginBottom: 20
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 10
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333'
  },
  categoriesContainer: {
    marginBottom: 20
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 20,
    marginRight: 10
  },
  categoryIcon: {
    width: 24,
    height: 24,
    marginRight: 5
  },
  categoryText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500'
  },
  hotelList: {
    paddingBottom: 20
  }
});

export default ExploreScreen;
