import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../constants/Colors';
import { setFont, setSize, setHeight } from '../utils/responsive';
import {FontWeight} from '../constants/Fonts';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


const AppButton = ({ title, onPress, style, textStyle }) => {
  return (
    <View style={[styles.button, style]}>
      <Text style={[styles.buttonText]} onPress={onPress}>
        {title}
      </Text>
    </View>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.borderLight,
    // paddingVertical: setSize(14),
    // borderRadius: setSize(8),
    paddingVertical: wp(4),
    borderRadius: wp('4%'),
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.textDark,
    fontSize: wp('5%'),
    fontWeight: FontWeight.bold,
  },
});
