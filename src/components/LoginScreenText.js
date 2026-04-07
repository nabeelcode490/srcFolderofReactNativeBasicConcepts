import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import Colors from '../constants/Colors';
import { setFont, setSize, setHeight } from '../utils/responsive';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const LoginScreenText = ({ children, style }) => {
  return (
    <View>
      <Text style={[styles.title, style]}>{children}</Text>
    </View>
  );
};

export default LoginScreenText;

// const styles = StyleSheet.create({
//   title: {
//     fontSize: setFont(14),
//     marginBottom: setSize(4),
//     backgroundColor: Colors.background,
//   },
// });

const styles = StyleSheet.create({
  title: {
    fontSize: wp('5%'),
    marginBottom: setSize('2%'),
    backgroundColor: Colors.background,
  },
});
