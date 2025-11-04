import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Image } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../../firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';

export default function SignUpScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    try {
      const userCredential = await register(email, password);
      const user = userCredential.user;


      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        name,
        email,
        hasSeenOnboarding: false,
      });

      Alert.alert('Success', 'Account created!');
      
      navigation.replace('MainTabs');
    } catch (err) {
      Alert.alert('Signup Error', err.message);
    }
  };


  return (
    <View style={styles.container}>
      <Image 
        source={require('../../assets/Images/LOGO/120x120.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Image 
        source={require('../../assets/Images/05-Sign up Page/icon.png')}
        style={styles.illustration}
        resizeMode="contain"
      />
      <Text style={styles.title}>Sign Up</Text>
      <TextInput style={styles.input} placeholder="Full Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={styles.buttonContainer}>
        <Button title="Sign Up" onPress={handleSignUp} />
        <Text style={styles.orText}>or</Text>
        <Button title="Already have an account? Sign In" onPress={() => navigation.navigate('SignIn')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 20,
    backgroundColor: '#fff'
  },
  logo: {
    width: 150,
    height: 50,
    alignSelf: 'center',
    marginBottom: 20
  },
  illustration: {
    width: '100%',
    height: 200,
    alignSelf: 'center',
    marginBottom: 20
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center',
    color: '#333'
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 5, 
    padding: 10, 
    marginBottom: 10,
    backgroundColor: '#f8f8f8'
  },
  buttonContainer: {
    marginTop: 20,
    gap: 10
  },
  orText: {
    textAlign: 'center',
    color: '#666',
    marginVertical: 10
  }
});
