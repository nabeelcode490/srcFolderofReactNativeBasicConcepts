import {StyleSheet} from 'react-native';
import Colors from '../../constants/Colors';
import {FontWeight} from '../../constants/Fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    backgroundColor: Colors.primary,
    padding: 20,
    paddingTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: FontWeight.bold,
    color: Colors.white,
  },
  logoutText: {
    color: Colors.textLight,
    fontSize: 15,
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.white,
  },
  productName: {
    fontSize: 17,
    fontWeight: FontWeight.semiBold,
    color: Colors.textDark,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 15,
    color: Colors.primary,
    marginBottom: 8,
  },
  tapHint: {
    fontSize: 12,
    color: Colors.textLight,
  },
});


export default styles;


