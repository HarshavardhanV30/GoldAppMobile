// navigation/BottomTabs.js
import React, { useRef, useEffect } from 'react';
import { Animated } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useRoute } from '@react-navigation/native';
import { SvgXml } from 'react-native-svg';

import HomeScreen from '../screens/HomeScreen';
import SellScreen from '../screens/SellScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DoorstepScreen from '../screens/DoorstepScreen';
import BuyGoldScreen from '../screens/newBuyScreen';
import SellGoldScreen from '../screens/Goldsellscreen';

// ==========================================
// 1. UNIQUE & PROFESSIONAL SVG ICONS
// ==========================================
const HomeIcon = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3 10.182V20a1 1 0 001 1h5v-6h4v6h5a1 1 0 001-1v-9.818a1 1 0 00-.316-.725l-6.368-5.789a1 1 0 00-1.332 0L3.316 9.457A1 1 0 003 10.182z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const SellingIcon = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Sleek Price Tag -->
  <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Tag Hole -->
  <line x1="7" y1="7" x2="7.01" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Elegant Currency Symbol inside -->
  <path d="M11 7h2M12 7v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;
const BuyGoldIcon = `
<svg width="24" height="24" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M198.8 194.2h114.3l18.5 73.1H180.3l18.5-73.1zM110.6 340.4h114.3l18.5 73.1H92l18.6-73.1zm176.5 0h114.3l18.5 73.1H268.6l18.5-73.1zM25.7 486.6h114.3l18.5 73.1H7.2l18.5-73.1zm176.5 0h114.3l18.5 73.1H185.7l18.5-73.1zm176.6 0H493l18.5 73.1H360.3l18.5-73.1z" 
    stroke="currentColor" 
    stroke-width="32" 
    stroke-linecap="round" 
    stroke-linejoin="round"
  />
</svg>`;

const SellGoldIcon = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Wealth/Asset Box -->
  <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <line x1="2" y1="10" x2="22" y2="10" stroke="currentColor" stroke-width="2"/>
  <!-- Fast Selling/Payout Arrow -->
  <path d="M12 14v4m0 0l-2-2m2 2l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
const DoorstepIcon = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M9 22V12h6v10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const ProfileIcon = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const Tab = createBottomTabNavigator();

// ==========================================
// 2. ANIMATED TAB ICON COMPONENT
// ==========================================
const AnimatedTabIcon = ({ iconXml, color, focused }) => {
  const scaleAnim = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: focused ? 1 : 0,
      duration: 250, // Slightly faster for snappier UI interaction
      useNativeDriver: false,
    }).start();
  }, [focused]);

  const bgColor = scaleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', '#e0f7e9'], 
  });

  return (
    <Animated.View
      style={{
        backgroundColor: bgColor,
        borderRadius: 20,
        paddingHorizontal: focused ? 12 : 6,
        paddingVertical: focused ? 6 : 4,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <SvgXml xml={iconXml} width={24} height={24} color={color} />
    </Animated.View>
  );
};

// ==========================================
// 3. MAIN NAVIGATION BOTTOM TABS
// ==========================================
const BottomTabs = () => {
  const route = useRoute();
  const userId = route?.params?.userId;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: 'teal',
        tabBarInactiveTintColor: '#555555',
        tabBarStyle: {
          height: 90,         // Optimized standard layout depth
          paddingBottom: 25,  // Fixes visual balancing metrics 
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,       // Standardized readable scale
          fontWeight: '500',
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        initialParams={{ userId }}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon iconXml={HomeIcon} color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Selling"
        component={SellScreen}
        initialParams={{ userId }}
        options={{
          tabBarLabel: 'Selling',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon iconXml={SellingIcon} color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="SellingBuyGoldScreen"
        component={BuyGoldScreen}
        initialParams={{ userId }}
        options={{
          tabBarLabel: 'Buy Gold',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon iconXml={BuyGoldIcon} color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="SellaGold"
        component={SellGoldScreen}
        initialParams={{ userId }}
        options={{
          tabBarLabel: 'Sell Gold',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon iconXml={SellGoldIcon} color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Doorsteppings"
        component={DoorstepScreen}
        initialParams={{ userId }}
        options={{
          tabBarLabel: 'Doorstep',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon iconXml={DoorstepIcon} color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={{ userId }}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon iconXml={ProfileIcon} color={color} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;