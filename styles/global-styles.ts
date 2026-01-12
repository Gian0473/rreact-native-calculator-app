import { Colors } from '@/constants/theme';
import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
 Background: {
  flex: 1,
  backgroundColor: Colors.background,
 },

 calculatorContainer: {
  flex: 1,
  justifyContent: 'flex-end',
  alignItems: 'center',
  paddingBottom: 20,
  width: '100%',
 },

 mainResult: {
  color: Colors.textPrimary,
  fontSize: 50,
  textAlign: 'right',
  justifyContent: 'center',
  fontWeight: 400,
 },

 subResult: {
  color: Colors.textSecondary,
  fontSize: 40,
  textAlign: 'right',
  justifyContent: 'center',
  fontWeight: 300,

 },

 row: {
  flexDirection: 'row',
  justifyContent: 'center',
  marginBottom: 10,
  paddingHorizontal: 10,
  width: '100%',
 },

 button: {
  height: 80,
  width: 80,
  borderRadius: 100,
  backgroundColor: Colors.darkGray,
  justifyContent: 'center',
  alignItems: 'center',
  marginHorizontal: 10,
 },

 buttonText: {
  textAlign: 'center',
  fontSize: 30,
  color: Colors.textPrimary,
  fontWeight: '300',
  fontFamily: 'SpaceMono-Regular',
 }
})