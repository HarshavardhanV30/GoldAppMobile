import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CategoryCard = ({ icon, title, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <View style={styles.iconContainer}>{icon}</View>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF9DB',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 10,
  },
  iconContainer: {
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default CategoryCard;
