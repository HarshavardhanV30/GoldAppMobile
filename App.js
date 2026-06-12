// App.js
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './navigation/BottomTabs';
import SplashScreen from './screens/SplashScreen';
import AuthLanding from './screens/AuthLanding';
import OtpVerificationScreen from './screens/ScreenOtp';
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

import SellGoldScreen from './screens/Goldsellscreen';
import Ordercancel from './screens/Ordercancel';
import AppEntry from './screens/AppEntry';
import { getUserId } from './Utils/storage';
import YourDetailsScreen from './screens/CustomersellingdetailsScreen';
import ReviewConfirmScreen from './screens/ReviewSellingDetailsScreen';
import PickupSuccessScreen from './screens/PickupRequestedScreen';
import ApplicationStatusScreen from './screens/sellApplicationstatus';

const Stack = createNativeStackNavigator();

const App = () => {

  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const checkLoginStatus = async () => {
      const userId = await getUserId();
      // If userId exists → go to MainApp, else go to Auth
      setInitialRoute(userId ? 'MainApp' : 'Splash');
    };
    checkLoginStatus();
  }, []);

  if (!initialRoute) {
    // While checking AsyncStorage, show a loader
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#008080" />
      </View>
    );
  }
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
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
        <Stack.Screen name="otpverify" component={OtpVerificationScreen}/>
      
        <Stack.Screen name='SellaGold' component={SellGoldScreen}/>
        <Stack.Screen name='customerdetail' component={YourDetailsScreen}/>
        <Stack.Screen name='ReviewScreen' component={ReviewConfirmScreen}/>
        <Stack.Screen name='pickupScreen' component={PickupSuccessScreen}/>
        <Stack.Screen name='Sellapplication' component={ApplicationStatusScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
