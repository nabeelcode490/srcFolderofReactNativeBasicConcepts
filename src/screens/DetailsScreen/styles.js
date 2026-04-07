import {StyleSheet} from 'react-native';
import Colors from '../../constants/Colors';
import {setSize, setFont, setHeight} from '../../utils/responsive';
import {FontWeight} from '../../constants/Fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  backButton: {
    padding: 16,
    paddingTop: 50,
  },
  backText: {
    fontSize: 16,
    color: Colors.primary,
  },
  content: {
    padding: 20,
  },
  productName: {
    fontSize: 26,
    fontWeight: FontWeight.bold,
    color: Colors.textDark,
    marginBottom: 8,
  },
  productPrice: {
    fontSize: setFont(22),
    color: Colors.primary,
    fontWeight: FontWeight.semiBold,
    marginBottom: setSize(24),
  },
  divider: {
    height: 1,
    backgroundColor: Colors.white,
    marginBottom: setSize(20),
  },
  sectionLabel: {
    fontSize: setFont(13),
    fontWeight: FontWeight.semiBold,
    color: Colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: setSize(10),
  },
  description: {
    fontSize: setFont(16),
    color: Colors.textDark,
    lineHeight: setSize(24),
    marginBottom: setSize(40),
  },
  cartButton: {
    backgroundColor: Colors.primary,
    padding: setSize(8),
    borderRadius: setSize(8),
    alignItems: 'center',
  },
  cartButtonText: {
    color: Colors.white,
    fontSize: setFont(16),
    fontWeight: FontWeight.semiBold,
  },
});

export default styles;