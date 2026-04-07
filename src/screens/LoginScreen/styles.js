import {StyleSheet} from 'react-native'
import Colors from '../../constants/Colors';
import {FontWeight} from '../../constants/Fonts';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 24,
    justifyContent: 'center',
  },
  title: { fontSize: 30, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { color: Colors.textLight, marginBottom: 32 },
  label: { fontSize: 14, color: Colors.textDark, marginBottom: 6, fontWeight: '500' },
  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderDark,
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    marginBottom: 4,
  },
  inputError: { borderColor: Colors.error },
  errorText: { color: Colors.error, fontSize: 12, marginBottom: 16 },

  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: hp('10%'),
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: FontWeight.bold,
  },
});

export default styles;