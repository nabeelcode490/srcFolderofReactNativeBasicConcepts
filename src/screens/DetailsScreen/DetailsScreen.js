import React from 'react';
import {
  View,
  Alert,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import AppButton from '../../components/AppButton';
import styles from './styles';
import Color from '../../constants/Colors';

export default function DetailsScreen({ navigation, route }) {
  const { productName, productPrice, productDescription } = route.params;

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.productName}>{productName}</Text>
        <Text style={styles.productPrice}>${productPrice.toFixed(2)}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionLabel}>Description</Text>
        <Text style={styles.description}>{productDescription}</Text>

        <TouchableOpacity style={styles.cartButton}>
          <Text style={styles.cartButtonText}>Add to Cart</Text>
        </TouchableOpacity>

        {/* Added the reusable button component here as well */}

        <AppButton
          title="Add to Cart"
          onPress={() => {
            Alert.alert(
              'Added to Cart',
              `${productName} has been added to your cart.`,
            );
          }}
          style={{ backgroundColor: '#3b5bdb', marginTop: 20 }}
          // textStyle={{ color: '#fff' }}
        />
      </View>
    </ScrollView>
  );
}