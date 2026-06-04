import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../theme/colors';

import HomeScreen from '../screens/HomeScreen';
import ClaimSubmitScreen from '../screens/ClaimSubmitScreen';
import ClaimTrackingScreen from '../screens/ClaimTrackingScreen';
import PolicyScreen from '../screens/PolicyScreen';
import MedicalNetworkScreen from '../screens/MedicalNetworkScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TAB_ITEMS = [
  { name: 'Home',          iconActive: '🏠', iconInactive: '🏠', labelZh: '主頁',   labelEn: 'Home',    component: HomeScreen },
  { name: 'ClaimTracking', iconActive: '📋', iconInactive: '📋', labelZh: '理賠',   labelEn: 'Claims',  component: ClaimTrackingScreen },
  { name: 'ClaimSubmit',   iconActive: '➕', iconInactive: '➕', labelZh: '提交',   labelEn: 'Submit',  component: ClaimSubmitScreen, isCTA: true },
  { name: 'Policy',        iconActive: '📄', iconInactive: '📄', labelZh: '保單',   labelEn: 'Policy',  component: PolicyScreen },
  { name: 'MedicalNetwork',iconActive: '🏥', iconInactive: '🏥', labelZh: '醫療',   labelEn: 'Network', component: MedicalNetworkScreen },
];

function TabIcon({ icon, label, focused, isCTA }) {
  if (isCTA) {
    return (
      <View style={styles.ctaTab}>
        <View style={styles.ctaCircle}>
          <Text style={styles.ctaIcon}>{icon}</Text>
        </View>
        <Text style={styles.ctaLabel}>{label}</Text>
      </View>
    );
  }
  return (
    <View style={styles.tabItem}>
      <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>{icon}</Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>{label}</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      {TAB_ITEMS.map(item => (
        <Tab.Screen
          key={item.name}
          name={item.name}
          component={item.component}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                icon={focused ? item.iconActive : item.iconInactive}
                label={item.labelZh}
                focused={focused}
                isCTA={item.isCTA}
              />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    height: 72,
    paddingBottom: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 12,
  },
  tabItem: {
    alignItems: 'center',
    paddingTop: 8,
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.5,
    marginBottom: 3,
  },
  tabIconFocused: {
    opacity: 1,
  },
  tabLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  tabLabelFocused: {
    color: Colors.primary,
    fontWeight: '700',
  },
  ctaTab: {
    alignItems: 'center',
    marginBottom: 4,
  },
  ctaCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  ctaIcon: {
    fontSize: 22,
  },
  ctaLabel: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
  },
});
