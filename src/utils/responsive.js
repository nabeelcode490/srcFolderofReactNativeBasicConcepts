// import {useWindowDimensions} from 'react-native'

// export default function Responsive(){
//     const {width, height} = useWindowDimensions();
// }
// import React from 'react';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
// import { StyleSheet } from 'react-native';


// const styles = StyleSheet.create({
//     primaryColors: {
//         backgroundColor: '#fff',
//     },
// })

// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import { Dimensions } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


const {width, height} = Dimensions.get('window');

export const setFont = (pixelSize) => {
  const percentage = (pixelSize / width) * 100;
  return wp(`${percentage}%`);
};

export const setSize = (pixelSize) => {
  const percentage = (pixelSize / width) * 100;
  return wp(`${percentage}%`);
};

export const setHeight = (pixelSize) => {
  const percentage = (pixelSize / height) * 100;
  return hp(`${percentage}%`);
};

// export { wp, hp };





