import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import {useAuth} from '../contexts/AuthContext';

export default function SignInScreen({ navigation }) {
  const { login, resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    try {
      await login(email, password);
      navigation.replace('MainTabs');
    } catch (err) {
      Alert.alert('Login Error', err.message);
    }
  };
   const handleReset = async () => {
    if (!email) return Alert.alert('Error', 'Enter your email');
    try {
      await resetPassword(email);
      Alert.alert('Success', 'Password reset email sent');
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"/>
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry/>
      <Button title="Sign In" onPress={handleSignIn}/>
      <Button title="Don't have an account? Sign Up" onPress={() => navigation.navigate('SignUp')}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:20 },
  title: { fontSize:24, fontWeight:'bold', marginBottom:20, textAlign:'center' },
  input: { borderWidth:1, borderColor:'#ccc', borderRadius:5, padding:10, marginBottom:10 },
});