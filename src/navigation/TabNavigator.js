/**
 * Not part of the lab file. Creates bottom tab navigation with Home, Search, and Settings
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import StackNavigator from './StackNavigator';
import SearchScreen from '../screens/SearchScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#3498db',
        tabBarInactiveTintColor: '#666',

        tabBarIcon: ({ color, size }) => {
          let iconName = 'home-outline';

          if (route.name === 'HomeTab') iconName = 'home-outline';
          else if (route.name === 'Search') iconName = 'search-outline';
          else if (route.name === 'Settings') iconName = 'settings-outline';

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      {/* Home Tab uses the Stack Navigator */}
      <Tab.Screen
        name="HomeTab"
        component={StackNavigator}
        options={{ title: 'Home' }}
      />

      {/* Single-screen tabs */}
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
