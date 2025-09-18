import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      router.push('/home'); // Navigate to Home after login
    }, 2000);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#050A0D', paddingHorizontal: 16 }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(0, 245, 196, 0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: 32 }}>
          <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(0, 245, 196, 0.2)', justifyContent: 'center', alignItems: 'center' }}>
            <FontAwesome name="lock" size={40} color="#00F5C4" />
          </View>
        </View>
        <Text style={{ fontSize: 28, fontWeight: '700', color: '#FFFFFF', textAlign: 'center', marginBottom: 8 }}>Welcome Back</Text>
        <Text style={{ fontSize: 18, color: '#00F5C4', textAlign: 'center', opacity: 0.8, marginBottom: 40 }}>Sign in to your GlobalVault</Text>
        <View style={{ width: '100%', maxWidth: 300 }}>
          <View style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 4, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(0, 245, 196, 0.2)' }}>
            <Text style={{ color: '#00F5C4', fontSize: 12, fontWeight: '600', marginBottom: 4, marginTop: 8 }}>EMAIL</Text>
            <TextInput
              style={{ color: '#FFFFFF', fontSize: 16, paddingBottom: 12 }}
              placeholder="Enter your email"
              placeholderTextColor="rgba(255, 255, 255, 0.5)"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          <View style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 4, marginBottom: 24, borderWidth: 1, borderColor: 'rgba(0, 245, 196, 0.2)', flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#00F5C4', fontSize: 12, fontWeight: '600', marginBottom: 4, marginTop: 8 }}>PASSWORD</Text>
              <TextInput
                style={{ color: '#FFFFFF', fontSize: 16, paddingBottom: 12 }}
                placeholder="Enter your password"
                placeholderTextColor="rgba(255, 255, 255, 0.5)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
            </View>
            <TouchableOpacity style={{ paddingBottom: 8 }} onPress={() => setShowPassword(!showPassword)}>
              <FontAwesome name={showPassword ? "eye-slash" : "eye"} size={20} color="rgba(255, 255, 255, 0.5)" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 32 }}>
            <Text style={{ color: '#00F5C4', fontSize: 14, fontWeight: '500' }}>Forgot Password?</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={{ backgroundColor: isLoading ? 'rgba(0, 245, 196, 0.5)' : '#00F5C4', paddingVertical: 16, paddingHorizontal: 32, borderRadius: 24, width: '100%', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading && <FontAwesome name="spinner" size={18} color="#050A0D" style={{ marginRight: 8 }} />}
            <Text style={{ color: '#050A0D', fontSize: 18, fontWeight: '600', textAlign: 'center' }}>{isLoading ? 'Signing In...' : 'Sign In'}</Text>
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 32 }}>
            <Text style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 16 }}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/signup')}>
              <Text style={{ color: '#00F5C4', fontSize: 16, fontWeight: '600', marginLeft: 4 }}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Login;