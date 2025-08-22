import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Header = ({ cartCount = 0, onSearch }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.headerContainer}>
      <Image
        source={require('../assets/gold app.jpg')}
        style={styles.smallLogo}
        resizeMode="contain"
      />
      <View style={styles.headerContent}>
        <Text style={styles.title}>G Buyers</Text>
      </View>
      <View style={styles.icons}>
        <TouchableOpacity onPress={() => navigation.navigate('Search')}>
  <Text style={styles.icon}>🔍</Text>
</TouchableOpacity>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  smallLogo: {
    width: 60,
    height: 60,
    borderRadius: 120,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 20,
    marginLeft: 10,
  },
  cartBadge: {
    position: 'absolute',
    right: -6,
    top: -4,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default Header;
