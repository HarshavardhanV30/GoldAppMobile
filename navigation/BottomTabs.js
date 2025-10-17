// navigation/BottomTabs.js
import React, { useRef, useEffect } from 'react';
import { View, Animated } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useRoute } from '@react-navigation/native';
import { SvgXml } from 'react-native-svg';

import HomeScreen from '../screens/HomeScreen';
import BuyScreen from '../screens/BuyScreen';
import SellScreen from '../screens/SellScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DoorstepScreen from '../screens/DoorstepScreen';

// SVG Icons
const HomeIcon = `<svg width="30" height="30" fill="black" xmlns="http://www.w3.org/2000/svg"><path d="M3 12l9-9 9 9h-2v9h-5v-6h-4v6H5v-9H3z"/></svg>`;
const BuyIcon = `<svg width="30" height="30" fill="black" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="15" r="12" stroke="black" stroke-width="2" fill="none"/><path d="M9 15h12M15 9v12" stroke="black" stroke-width="2"/></svg>`;
const SellIcon = `<svg width="30" height="30" fill="black" xmlns="http://www.w3.org/2000/svg"><path d="M5 15h20M15 5v20" stroke="black" stroke-width="2"/></svg>`;
const ProfileIcon = `<svg width="30" height="30" fill="black" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="10" r="5"/><path d="M5 25c0-5 5-8 10-8s10 3 10 8" stroke="black" stroke-width="2" fill="none"/></svg>`;
const DoorstepIcon = `<svg width="30" height="30" fill="black" xmlns="http://www.w3.org/2000/svg"><path d="M4 4h22v22H4V4zm3 3v16h16V7H7zm3 3h10v3H10v-3zm0 5h10v3H10v-3z"/></svg>`;

const Tab = createBottomTabNavigator();

// Animated Tab Icon Component
const AnimatedTabIcon = ({ iconXml, color, focused }) => {
  const scaleAnim = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: focused ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [focused]);

  const bgColor = scaleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', '#e0f7e9'], // Smooth transition
  });

  return (
    <Animated.View
      style={{
        backgroundColor: bgColor,
        borderRadius: 25,
        padding: focused ? 10 : 0,
      }}
    >
      <SvgXml xml={iconXml.replace(/black/g, color)} width={30} height={30} />
    </Animated.View>
  );
};

const BottomTabs = () => {
  const route = useRoute();
  const userId = route?.params?.userId;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: 'green',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          height: 110,
          paddingBottom: 48,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          marginTop: 12,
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
        name="Buy"
        component={BuyScreen}
        initialParams={{ userId }}
        options={{
          tabBarLabel: 'Buy',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon iconXml={BuyIcon} color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Sell"
        component={SellScreen}
        initialParams={{ userId }}
        options={{
          tabBarLabel: 'Sell',
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon iconXml={SellIcon} color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Doorstep"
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
