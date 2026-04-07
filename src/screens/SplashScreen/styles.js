import {StyleSheet} from 'react-native'
import Colors from '../../constants/Colors'
import {FontWeight} from '../../constants/Fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appName: {
    fontSize: 36,
    fontWeight: FontWeight.bold,
    color: Colors.white,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: Colors.primaryLight,
    marginBottom: 40,
  },
  spinner: {
    marginTop: 20,
  },
});

export default styles;
