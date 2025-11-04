import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDVbcf-4pKFS58G7jwMiZvOwThfzzQ3aNw",
  authDomain: "hotel-booking-app-f95c3.firebaseapp.com",
  projectId: "hotel-booking-app-f95c3",
  storageBucket: "hotel-booking-app-f95c3.firebasestorage.app",
  messagingSenderId: "279511221023",
  appId: "1:279511221023:web:397d57b26fbc6e2093262a",
  measurementId: "G-6PQV13VZSN"
};

const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});
const db = getFirestore(app);
export { auth, db };