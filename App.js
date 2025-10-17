// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './navigation/BottomTabs';
import SplashScreen from './screens/SplashScreen';
import AuthLanding from './screens/AuthLanding';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import ForgotPassword from './screens/ForgotPassword';
import ProductScreen from './screens/ProductScreen';
import CartScreen from './screens/CartScreen';
import AddressScreen from './screens/AddressScreen';
import PaymentScreen from './screens/PaymentScreen';
import OrderSuccessScreen from './screens/OrderSuccessScreen';
import Orders from './screens/OrdersScreen';
import Profile from './screens/ProfileScreen';
import SearchScreen from './screens/SearchScreen';
import storage from './Utils/storage';
import EditProfileScreen from './screens/EditProfileScreen';
import DeliveryAddressScreen from './screens/DeliveryAddressScreen';
import FAQsScreen from './screens/faqscreen';
import SupportScreen from './screens/SupportScreen';
import SellSuccessScreen from './screens/Sellsucessscreen';
import LoanRequestSuccessScreen from './screens/Loansucess';
import Ordercancel from './screens/Ordercancel';
import AppEntry from './screens/AppEntry';
const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Auth" component={AuthLanding} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignUpScreen} />
        <Stack.Screen name="Forgotpassword" component={ForgotPassword} />
        <Stack.Screen name="Product" component={ProductScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Address" component={AddressScreen} />
        <Stack.Screen name="Payment" component={PaymentScreen} />
        <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
        <Stack.Screen name="Orders" component={Orders} />
        <Stack.Screen name="editprofile" component={EditProfileScreen} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="faq" component={FAQsScreen} />
        <Stack.Screen name="support" component={SupportScreen} />
        <Stack.Screen name="SelectedAddress" component={DeliveryAddressScreen} />
        <Stack.Screen name="MainApp" component={BottomTabs} />
        <Stack.Screen name="sellsucess" component={SellSuccessScreen} />
        <Stack.Screen name="ordercancel" component={Ordercancel} />
        <Stack.Screen name="appentry" component={AppEntry} />
        <Stack.Screen name="loansucess" component={LoanRequestSuccessScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
