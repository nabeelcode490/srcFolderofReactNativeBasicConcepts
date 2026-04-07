import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../../constants/Colors';
import styles from './styles'
import StorageKeys from '../../constants/StorageKeys';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const checkAuthToken = async () => {
      try {
        const token = await AsyncStorage.getItem(StorageKeys.AUTH_TOKEN);

        setTimeout(() => {
          if (token !== null) {
            navigation.replace('Home');
          } else {
            navigation.replace('Login');
          }
        }, 2000);
      } catch (error) {
        navigation.replace('Login');
      }
    };

    checkAuthToken();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>My Shop</Text>
      <Text style={styles.tagline}>Elegant Watches</Text>
      <ActivityIndicator
        size="large"
        color={Colors.white}
        style={styles.spinner}
      />
    </View>
  );
}

