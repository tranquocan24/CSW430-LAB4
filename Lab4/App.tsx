import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import 'react-native-get-random-values';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import Contact from './src/Contact.jsx';
import ProfileContact from './src/ProfileContact';
import Store from './src/Store';
import Favorites from './src/Favorites';

const Stack = createStackNavigator();

function ContactScreen() {
  return (
    <Stack.Navigator
      initialRouteName="Contacts"
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen
        name="Contacts"
        component={Contact}
        options={{ title: 'Contacts' }}
      />
      <Stack.Screen
        name="ProfileContact"
        component={ProfileContact}
        options={{ title: 'Profile contact' }}
      />
    </Stack.Navigator>
  );
}

function FavouriteScreen() {
  return (
    <Stack.Navigator
      initialRouteName="Favorites"
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen
        name="Favorites"
        component={Favorites}
        options={{ title: 'Favorites' }}
      />
      <Stack.Screen
        name="ProfileContact"
        component={ProfileContact}
        options={{ title: 'Profile contact' }}
      />
    </Stack.Navigator>
  );
}

const Tab = createMaterialBottomTabNavigator();
const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Contacts"
      barStyle={{ backgroundColor: 'blue' }}
      labeled={false}
      activeColor="#fff"
      inactiveColor="#000"
    >
      <Tab.Screen
        name="Contacts"
        component={ContactScreen}
        options={{
          tabBarIcon: ({ color }: { color: string }) => (
            <Icon name="format-list-bulleted" size={26} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavouriteScreen}
        options={{
          tabBarIcon: ({ color }: { color: string }) => (
            <Icon name="star-check" size={26} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

function App() {
  return (
    <Provider store={Store}>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </Provider>
  );
}

export default App;
