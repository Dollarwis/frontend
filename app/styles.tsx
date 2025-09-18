// app/styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  flex1: { flex: 1 },
  justifyCenter: { justifyContent: 'center' },
  itemsCenter: { alignItems: 'center' },
  bgGradient: {
    flex: 1,
    width: '100%',
    backgroundColor: '#1C2526', // Dark base like Worldcoin
    opacity: 0.9,
  },
  text3xl: { fontSize: 32, lineHeight: 38 },
  text2xl: { fontSize: 24, lineHeight: 30 },
  fontBold: { fontWeight: 'bold' },
  textWhite: { color: '#FFFFFF' },
  textGold: { color: '#FFD700' }, // Gold accent for premium feel
  mt4: { marginTop: 16 },
  topRightButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    padding: 12,
    backgroundColor: '#FFD700', // Gold button like Worldcoin accents
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});