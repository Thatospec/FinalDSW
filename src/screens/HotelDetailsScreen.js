import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  ImageBackground,
  Dimensions,
  TextInput
} from 'react-native';
import ReviewItem from '../components/ReviewItem';
import { useAuth } from '../contexts/AuthContext';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

const { width } = Dimensions.get('window');

const HotelDetailsScreen = ({ route, navigation }) => {
  const { hotel } = route.params;

  const amenities = [
    { id: '1', icon: require('../../assets/Images/10-Hotel Detail Page/Frame 1.png'), name: 'Wi-Fi' },
    { id: '2', icon: require('../../assets/Images/10-Hotel Detail Page/Frame 2.png'), name: 'Pool' },
    { id: '3', icon: require('../../assets/Images/10-Hotel Detail Page/Frame 3.png'), name: 'Gym' },
    { id: '4', icon: require('../../assets/Images/10-Hotel Detail Page/Frame 4.png'), name: 'Restaurant' },
  ];

  const initialReviews = [
    { 
      id: '1', 
      user: 'John Doe', 
      rating: 5, 
      comment: 'Excellent stay! The service was impeccable.',
      avatar: require('../../assets/Images/10-Hotel Detail Page/profile-1.png'),
      date: '2 days ago'
    },
    { 
      id: '2', 
      user: 'Jane Smith', 
      rating: 4, 
      comment: 'Great location and amenities.',
      avatar: require('../../assets/Images/10-Hotel Detail Page/profile-2 copy.png'),
      date: '1 week ago'
    }
  ];

  const [reviews, setReviews] = useState(initialReviews);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState('5');
  const { user } = useAuth();

  const imageGallery = [
    require('../../assets/Images/10-Hotel Detail Page/image-1-3.png'),
    require('../../assets/Images/10-Hotel Detail Page/image-13.png'),
    require('../../assets/Images/10-Hotel Detail Page/image-14.png'),
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageBackground 
          source={hotel.image || imageGallery[0]} 
          style={styles.headerImage}
        >
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Image 
              source={require('../../assets/Images/10-Hotel Detail Page/Vector.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>
        </ImageBackground>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.title}>{hotel.name}</Text>
        <View style={styles.locationContainer}>
          <Image 
            source={require('../../assets/Images/10-Hotel Detail Page/Frame -1.png')}
            style={styles.locationIcon}
          />
          <Text style={styles.location}>{hotel.location}</Text>
        </View>

        <View style={styles.ratingPriceContainer}>
          <View style={styles.ratingContainer}>
            <Image 
              source={require('../../assets/Images/10-Hotel Detail Page/Frame -2.png')}
              style={styles.starIcon}
            />
            <Text style={styles.rating}>{hotel.rating}</Text>
            <Text style={styles.reviews}>({hotel.reviews} reviews)</Text>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${hotel.price}</Text>
            <Text style={styles.perNight}>/night</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          Experience luxury and comfort in our beautifully designed rooms. 
          Located in the heart of the city with easy access to major attractions.
        </Text>

        
        <Text style={styles.sectionTitle}>Amenities</Text>
        <View style={styles.amenitiesContainer}>
          {amenities.map((item) => (
            <View key={item.id} style={styles.amenityItem}>
              <Image source={item.icon} style={styles.amenityIcon} />
              <Text style={styles.amenityName}>{item.name}</Text>
            </View>
          ))}
        </View>

       
        <Text style={styles.sectionTitle}>Gallery</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.gallery}
        >
          {imageGallery.map((image, index) => (
            <Image 
              key={index}
              source={image}
              style={styles.galleryImage}
            />
          ))}
        </ScrollView>

       
  <View style={styles.reviewsContainer}>
          <View style={styles.reviewsHeader}>
            <Text style={styles.sectionTitle}>Reviews</Text>
            <TouchableOpacity onPress={() => navigation.navigate('AllReviews', { hotel })}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={{ marginBottom: 10 }}>
            <Text style={{ fontWeight: '600', marginBottom: 6 }}>Add a review</Text>
            <TextInput
              style={{ borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 6, marginBottom: 8 }}
              placeholder="Write your review"
              value={newComment}
              onChangeText={setNewComment}
            />
            <TextInput
              style={{ borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 6, marginBottom: 8 }}
              placeholder="Rating (1-5)"
              keyboardType="numeric"
              value={newRating}
              onChangeText={setNewRating}
            />
            <TouchableOpacity
              style={{ backgroundColor: '#007AFF', padding: 10, borderRadius: 6, alignItems: 'center' }}
              onPress={async () => {
                if (!user) return navigation.navigate('SignIn');
                const ratingNum = parseInt(newRating, 10) || 5;
                const reviewObj = {
                  id: Date.now().toString(),
                  user: user.displayName || 'You',
                  rating: ratingNum,
                  comment: newComment,
                  date: 'Just now'
                };
               
                try {
                  await addDoc(collection(db, 'reviews'), {
                    hotelId: hotel.id || null,
                    uid: user.uid,
                    user: user.displayName || null,
                    rating: ratingNum,
                    comment: newComment,
                    createdAt: new Date().toISOString()
                  });
                  setReviews(prev => [reviewObj, ...prev]);
                  setNewComment('');
                  setNewRating('5');
                } catch (err) {
                  console.log('Error saving review', err);
                }
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '600' }}>Submit Review</Text>
            </TouchableOpacity>
          </View>

          {reviews.map((review) => (
            <ReviewItem key={review.id} review={review} />
          ))}
        </View>

        
        <TouchableOpacity 
          style={styles.bookButton}
          onPress={() => navigation.navigate('Booking', { hotel })}
        >
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  imageContainer: {
    width: '100%',
    height: 300
  },
  headerImage: {
    width: '100%',
    height: '100%'
  },
  backButton: {
    padding: 15,
    marginTop: 40,
    marginLeft: 15
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff'
  },
  contentContainer: {
    padding: 20,
    marginTop: -30,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15
  },
  locationIcon: {
    width: 20,
    height: 20,
    marginRight: 5
  },
  location: {
    fontSize: 16,
    color: '#666'
  },
  ratingPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  starIcon: {
    width: 20,
    height: 20,
    marginRight: 5
  },
  rating: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 5
  },
  reviews: {
    fontSize: 14,
    color: '#666'
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline'
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF'
  },
  perNight: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333'
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 20
  },
  amenitiesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  amenityItem: {
    alignItems: 'center',
    width: width / 4 - 20
  },
  amenityIcon: {
    width: 40,
    height: 40,
    marginBottom: 5
  },
  amenityName: {
    fontSize: 12,
    color: '#666'
  },
  gallery: {
    marginBottom: 20
  },
  galleryImage: {
    width: 200,
    height: 150,
    borderRadius: 10,
    marginRight: 10
  },
  reviewsContainer: {
    marginBottom: 20
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },
  seeAll: {
    color: '#007AFF',
    fontSize: 14
  },
  bookButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});

export default HotelDetailsScreen;
