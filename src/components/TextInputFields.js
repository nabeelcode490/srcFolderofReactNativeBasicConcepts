import React from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '../constants/Colors';
import { setFont, setSize, setHeight } from '../utils/responsive';
import {Ionicons} from '@react-native-vector-icons/ionicons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


const TextInputFields = ({ 
  title, 
  value, 
  error, 
  onChangeText, 
  secureTextEntry,
  onToggleIconPress,    
  ...rest 
}) => {
  return (
    <View style={{ marginBottom: 15 }}>
      {title ? <Text style={styles.titleText}>{title}</Text> : null}

      <View style={[styles.inputContainer, error ? styles.inputError : null]}>
        <TextInput
          style={styles.textInput}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry} 
          {...rest}
        />

        {onToggleIconPress ? (
          <TouchableOpacity style={styles.iconButton} onPress={onToggleIconPress}>
            {/* <Text style={styles.iconText}>
              {secureTextEntry ? '🙈' : '👁️'}
            </Text> */}
            <Ionicons
                name={secureTextEntry ? 'eye-off' : 'eye'}
                size={22}
                color={Colors.textLight}

            />
          </TouchableOpacity>
        ) : null}

      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

export default TextInputFields;

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row', 
    alignItems: 'center',  
    backgroundColor: Colors.white,
    borderWidth: setSize(1),
    borderColor: Colors.textLight,
    borderRadius: setSize(8),
    marginBottom: setSize(8),
  },
  textInput: {
    flex: 1,     
    padding: 12,
    fontSize: setFont(15),
  },
  inputError: { 
    borderColor: Colors.error, 
  },
  errorText: { 
    color: Colors.error, 
    fontSize: setFont(12), 
    // marginBottom: setSize(16)
    marginBottom: wp("4%"), 
  },
  iconButton: {
    // padding: setSize(10),
    // paddingRight: setSize(15),
    padding: wp('5%'),
    paddingRight: wp('7%'),
  },
  iconText: {
    fontSize: setFont(18),
  },
});