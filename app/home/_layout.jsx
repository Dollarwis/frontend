import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { useRef } from "react";
import { Animated, TouchableOpacity } from "react-native";

export default function TabLayout() {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const animateTab = () => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 0.9,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1.1,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#00F5C4",
        tabBarInactiveTintColor: "rgba(255,255,255,0.6)",
        tabBarStyle: {
          backgroundColor: "rgba(5,10,13,0.97)", // Dark background
          borderTopWidth: 0,
          height: 80,
          paddingBottom: 0,
          position: "absolute",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          shadowColor: "#00F5C4",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          letterSpacing: 0.5,
          marginBottom: 8,
        },
        headerShown: false,
        tabBarButton: (props) => (
          <TouchableOpacity
            {...props}
            activeOpacity={0.8}
            onPress={(e) => {
              animateTab();
              props.onPress(e);
            }}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Animated.View
              style={{ transform: [{ scale: focused ? scaleAnim : 1 }] }}
            >
              <FontAwesome size={26} name="home" color={color} />
            </Animated.View>
          ),
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dadboard",
          tabBarIcon: ({ color, focused }) => (
            <Animated.View
              style={{ transform: [{ scale: focused ? scaleAnim : 1 }] }}
            >
              <FontAwesome size={26} name="line-chart" color={color} />
            </Animated.View>
          ),
        }}
      />
      <Tabs.Screen
        name="login"
        options={{
          title: "Login",
          tabBarIcon: ({ color, focused }) => (
            <Animated.View
              style={{ transform: [{ scale: focused ? scaleAnim : 1 }] }}
            >
              <FontAwesome size={26} name="sign-in" color={color} />
            </Animated.View>
          ),
        }}
      />
      <Tabs.Screen
        name="transaction"
        options={{
          title: "Activity",
          tabBarIcon: ({ color, focused }) => (
            <Animated.View
              style={{ transform: [{ scale: focused ? scaleAnim : 1 }] }}
            >
              <FontAwesome size={26} name="history" color={color} />
            </Animated.View>
          ),
        }}
      />
    </Tabs>
  );
}
