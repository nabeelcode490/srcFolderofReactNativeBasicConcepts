import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProductCard from '../../components/ProductCard';
import ScreenHeader from '../../components/ScreenHeader';
import styles from './styles';
import Colors from '../../constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';


// const PRODUCTS = [
//   {
//     id: 1,
//     name: 'Wireless Headphones',
//     price: 49.99,
//     description:
//       'Over-ear wireless headphones with noise cancellation. 30-hour battery life. Foldable design for easy portability. Compatible with all Bluetooth devices.',
//   },
//   {
//     id: 2,
//     name: 'Mechanical Keyboard',
//     price: 89.99,
//     description:
//       'Compact TKL mechanical keyboard with Cherry MX switches. RGB backlit keys. Detachable USB-C cable. Available in blue and brown switches.',
//   },
//   {
//     id: 3,
//     name: 'USB-C Hub',
//     price: 29.99,
//     description:
//       '7-in-1 USB-C hub with HDMI 4K output, 3 USB-A ports, SD card reader, and 100W power delivery pass-through. Plug and play, no drivers needed.',
//   },
//   {
//     id: 4,
//     name: 'Webcam 1080p',
//     price: 39.99,
//     description:
//       'Full HD 1080p webcam with built-in microphone. Auto light correction. Wide 90° field of view. Works with Zoom, Teams, and all major video apps.',
//   },
//   {
//     id: 5,
//     name: 'Portable SSD',
//     price: 64.99,
//     description:
//       '500GB portable SSD with USB 3.2 speeds up to 1050MB/s. Shockproof and compact. Comes with USB-C and USB-A cables.',
//   },
// ];

export default function HomeScreen({ navigation }) {

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError]= useState(null);
  const [refreshingSpinner, setRefreshingSpinner] = useState(false);

  useEffect(()=>{
    fetchProducts();
  }, []);

  const fetchProducts = async (isPulltoRefresh=false)=>{
    try{
      if(isPulltoRefresh===true)
        setRefreshingSpinner(true);
      else
        setIsLoading(true);

      const response = await fetch('https://fakestoreapi.com/products');
      const json_response = await response.json();
      setProducts(json_response);
    }catch (err){
      console.error(err);
      setError('Fetch request failed');
    }finally{
      setIsLoading(false);
      setRefreshingSpinner(false);
    }
  };




  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('authToken');
          navigation.replace('Login');
        },
      },
    ]);
  };

  const handleProductPress = item => {
    navigation.navigate('Details', {
      productId: item.id,
      productName: item.title,
      productPrice: item.price,
      productDescription: item.description,
    });
  };

  const onRefresh = (async()=>{
    setRefreshingSpinner(true);

    try{
      await fetchProducts(true);
    }catch(err){
      console.error("Failed to refresh", err);
    }finally{
      setRefreshingSpinner(false);
    }

  })

  if (isLoading) {
    return (
      <SafeAreaView>
        <View style={{flex:1, alignItems:'center', justifyContent: 'center'}}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={{ marginTop: 10 }}>Loading live products...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title="Products" onPress={handleLogout} />
      {/* <View style={styles.header}>
        <Text style={styles.headerTitle}>Products</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View> */}

      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        refreshControl={<RefreshControl refreshing={refreshingSpinner} onRefresh={onRefresh}/>}
        renderItem={({ item }) => (
          // <TouchableOpacity
          //   style={styles.card}
          //   onPress={() => handleProductPress(item)}
          // >
          //   <Text style={styles.productName}>{item.name}</Text>
          //   <Text style={styles.productPrice}>{item.price.toFixed(2)}</Text>
          //   <Text style={styles.tapHint}>Tap to see details →</Text>
          // </TouchableOpacity>

          // I have made this product card as a component
          <ProductCard
            productName={item.title}
            productPrice={item.price}
            onPress={() => {
              handleProductPress(item);
            }}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

