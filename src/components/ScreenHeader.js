import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { setFont, setSize, setHeight } from '../utils/responsive';
import Colors from '../constants/Colors';
import {FontWeight} from '../constants/Fonts';

//Is this component making good practice? (i.e: added onPress prop but maybe every screen don't have this option of logout, so in some cases it'll be useless)
const ScreenHeader = ({ title, onPress }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ScreenHeader;

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.primary,
    padding: setSize(20),
    paddingTop: setSize(50),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: setFont(24),
    fontWeight: FontWeight.bold,
    color: Colors.textDark,
  },
  logoutText: {
    color: Colors.textDark,
    fontSize: setFont(15),
  },
});
