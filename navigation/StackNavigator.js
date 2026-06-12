import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import your screens
import SplashScreen from '../screens/SplashScreen';
import AuthLanding from '../screens/AuthLanding';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import HomeScreen from '../screens/HomeScreen';

import SellScreen from '../screens/SellScreen';
import profile from '../screens/ProfileScreen';
import ProductScreen from '../screens/ProductScreen';
import CartScreen from '../screens/CartScreen';
import DeliveryAddressScreen from '../screens/DeliveryAddressScreen';
import AddressScreen from '../screens/AddressScreen';
import PaymentScreen from '../screens/PaymentScreen';
import SearchScreen from '../screens/SearchScreen';
import YourDetailsScreen from '../screens/CustomersellingdetailsScreen';
import ReviewConfirmScreen from './screens/ReviewSellingDetailsScreen';
import PickupSuccessScreen from './screens/PickupRequestedScreen';
import ApplicationStatusScreen from './screens/sellApplicationstatus';



const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Auth"
        component={AuthLanding}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Login' }}
      />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen
        name="Signup"
        component={SignUpScreen}
        options={{ title: 'Sign Up' }}
      />
      <Stack.Screen
          name="Forgotpassword"
          component={ForgotPassword}
          options={{ title: 'forgotpassword' }}
        />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
        <Stack.Screen
          name="sell"
          component={SellScreen}
          options={{ title: 'sellScreen' }}
        />
        <Stack.Screen name="Address" component={AddressScreen} />
        <Stack.Screen name="SelectedAddress" component={DeliveryAddressScreen} />
         <Stack.Screen name="Product" component={ProductScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="search" component={SearchScreen} />
        <Stack.Screen name="Payment" component={PaymentScreen} />
        <Stack.Screen name='customerdetail' component={YourDetailsScreen}/>
        <Stack.Screen name='ReviewScreen' component={ReviewConfirmScreen}/>
        <Stack.Screen name='pickupScreen' component={PickupSuccessScreen}/>
        <Stack.Screen name='Sellapplication' component={ApplicationStatusScreen}/>
        <Stack.Screen
          name="Profile"
          component={Profiles}
          options={{ title: 'Profile' }}
        />
    </Stack.Navigator>
  );
};

export default StackNavigator;
