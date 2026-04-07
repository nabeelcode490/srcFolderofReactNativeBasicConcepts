import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { setFont, setSize, setHeight } from '../utils/responsive';
import Colors from '../constants/Colors';

const ProductCard = ({ productName, productPrice, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.productName}>{productName}</Text>
      <Text style={styles.productPrice}>${productPrice.toFixed(2)}</Text>
      <Text style={styles.tapHint}>Tap to see details →</Text>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: setSize(8),
    padding: setSize(16),
    marginBottom: setSize(12),
    borderWidth: setSize(1),
    borderColor: Colors.textLight,
  },
  productName: {
    fontSize: setFont(17),
    fontWeight: '600',
    color: Colors.textDark,
    marginBottom: setSize(14),
  },
  productPrice: {
    fontSize: setFont(15),
    color: Colors.primary,
    marginBottom: setSize(8),
  },
  tapHint: {
    fontSize: setFont(12),
    color: Colors.textMedium,
  },
});
