import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useRoute } from '@react-navigation/native';
import { SvgXml } from 'react-native-svg';

import HomeScreen from '../screens/HomeScreen';
import BuyScreen from '../screens/BuyScreen';
import SellScreen from '../screens/SellScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DoorstepScreen from '../screens/DoorstepScreen';
import BuyGoldScreen from './screens/SellingScreen';
// SVG Icons
// Home and Doorstep made thicker with stroke-width="4"
const HomeIcon = `<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg">
<path d="M3 12l9-9 9 9h-2v9h-5v-6h-4v6H5v-9H3z" stroke="black" stroke-width="4" fill="none"/>
</svg>`;

const BuyIcon = `<svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="12" r="10" stroke="black" stroke-width="3" fill="none"/>
<path d="M8 12h8M12 8v8" stroke="black" stroke-width="3"/>
</svg>`;

const SellIcon = `<svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5 12h14M12 5v14" stroke="black" stroke-width="3"/>
</svg>`;

const ProfileIcon = `<svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="8" r="4" stroke="black" stroke-width="3"/>
<path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke="black" stroke-width="3" fill="none"/>
</svg>`;

const DoorstepIcon = `<svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h8v2H8V8zm0 4h8v2H8v-2z" stroke="black" stroke-width="4" fill="none"/>
</svg>`;

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  const route = useRoute();
  const userId = route?.params?.userId || null;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007bff',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { paddingBottom: 40, height: 100 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <SvgXml xml={HomeIcon.replace(/black/g, color)} width={30} height={30} />
          ),
        }}
      />
      <Tab.Screen
        name="Buyings"
        component={BuyScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <SvgXml xml={BuyIcon.replace(/black/g, color)} width={28} height={28} />
          ),
        }}
      />
      <Tab.Screen
        name="Sell"
        component={SellScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <SvgXml xml={SellIcon.replace(/black/g, color)} width={28} height={28} />
          ),
        }}
      />
      <Tab.Screen
        name="Doorsteppingss"
        component={DoorstepScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <SvgXml xml={DoorstepIcon.replace(/black/g, color)} width={30} height={30} />
          ),
        }}
      />
      <Tab.Screen
        name="Profilessssssss"
        children={() => <ProfileScreen userId={userId} />}
        options={{
          tabBarIcon: ({ color }) => (
            <SvgXml xml={ProfileIcon.replace(/black/g, color)} width={28} height={28} />
          ),
        }}
      />
      <Tab.Screen
        name="newbuygold"
        component={BuyGoldScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <SvgXml xml={DoorstepIcon.replace(/black/g, color)} width={30} height={30} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        children={() => <ProfileScreen userId={userId} />}
        options={{
          tabBarIcon: ({ color }) => (
            <SvgXml xml={ProfileIcon.replace(/black/g, color)} width={28} height={28} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;
