import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Provider } from 'react-redux';
import 'react-native-get-random-values';
import Icon from 'react-native-vector-icons/MaterialIcons';

import Contact from './src/Contact.jsx';
import ProfileContact from './src/ProfileContact';
import Store from './src/Store';
import Favorites from './src/Favorites';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const ContactsIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="contacts" size={size} color={color} />
);

const FavoritesIcon = ({ color, size }: { color: string; size: number }) => (
  <Icon name="star" size={size} color={color} />
);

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

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Contacts"
      screenOptions={{
        drawerStyle: {
          backgroundColor: '#fff',
          width: 240,
        },
        drawerActiveTintColor: 'blue',
        drawerInactiveTintColor: '#000',
        headerShown: false,
      }}
    >
      <Drawer.Screen
        name="Contacts"
        component={ContactScreen}
        options={{
          drawerIcon: ContactsIcon,
        }}
      />
      <Drawer.Screen
        name="Favorites"
        component={FavouriteScreen}
        options={{
          drawerIcon: FavoritesIcon,
        }}
      />
    </Drawer.Navigator>
  );
};

function App() {
  return (
    <Provider store={Store}>
      <NavigationContainer>
        <DrawerNavigator />
      </NavigationContainer>
    </Provider>
  );
}

export default App;
