import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    joinedDate: 'January 15, 2023',
    verificationStatus: 'Verified',
    walletAddress: '0x7f...3a4b'
  });

  const handleChangePassword = () => {
    if (!currentPassword) {
      Alert.alert('Error', 'Please enter your current password');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }
    
    if (newPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    
    // Here you would typically call your API to change password
    Alert.alert('Success', 'Password changed successfully');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <ScrollView style={{
      flex: 1,
      backgroundColor: '#050A0D',
      paddingHorizontal: 16,
      paddingTop: 50,
    }}>
      <TouchableOpacity
        style={{
          position: 'absolute',
          top: 50,
          left: 20,
          zIndex: 10,
        }}
        onPress={() => router.back()}
      >
        <FontAwesome name="arrow-left" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      <View style={{ alignItems: 'center', marginBottom: 30 }}>
        <View style={{
          width: 100,
          height: 100,
          borderRadius: 50,
          backgroundColor: 'rgba(0, 245, 196, 0.1)',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <FontAwesome name="user" size={40} color="#00F5C4" />
        </View>
        <Text style={{
          fontSize: 24,
          fontWeight: '700',
          color: '#FFFFFF',
          marginBottom: 5,
        }}>
          {userData.name}
        </Text>
        <Text style={{
          color: '#00F5C4',
          fontSize: 14,
        }}>
          {userData.verificationStatus}
        </Text>
      </View>

      {/* User Details Section */}
      <View style={{
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 25,
      }}>
        <View style={{ flexDirection: 'row', marginBottom: 15 }}>
          <FontAwesome name="envelope" size={18} color="#00F5C4" style={{ marginRight: 10 }} />
          <Text style={{ color: '#FFFFFF', flex: 1 }}>{userData.email}</Text>
        </View>
        
        <View style={{ flexDirection: 'row', marginBottom: 15 }}>
          <FontAwesome name="phone" size={18} color="#00F5C4" style={{ marginRight: 10 }} />
          <Text style={{ color: '#FFFFFF', flex: 1 }}>{userData.phone}</Text>
        </View>
        
        <View style={{ flexDirection: 'row', marginBottom: 15 }}>
          <FontAwesome name="calendar" size={18} color="#00F5C4" style={{ marginRight: 10 }} />
          <Text style={{ color: '#FFFFFF', flex: 1 }}>Joined {userData.joinedDate}</Text>
        </View>
        
        <View style={{ flexDirection: 'row' }}>
          <FontAwesome name="wallet" size={18} color="#00F5C4" style={{ marginRight: 10 }} />
          <Text style={{ color: '#FFFFFF', flex: 1 }} numberOfLines={1} ellipsizeMode="middle">
            {userData.walletAddress}
          </Text>
        </View>
      </View>

      {/* Password Change Section */}
      <Text style={{
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 15,
      }}>
        Security Settings
      </Text>

      <View style={{ marginBottom: 20 }}>
        <Text style={{
          color: '#00F5C4',
          fontSize: 14,
          marginBottom: 8,
        }}>
          Current Password
        </Text>
        <View style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderRadius: 12,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TextInput
            style={{
              color: '#FFFFFF',
              padding: 16,
              fontSize: 16,
              flex: 1,
            }}
            placeholder="Enter current password"
            placeholderTextColor="#666"
            secureTextEntry={!showPassword}
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />
          <TouchableOpacity 
            style={{ padding: 16 }}
            onPress={() => setShowPassword(!showPassword)}
          >
            <FontAwesome 
              name={showPassword ? 'eye-slash' : 'eye'} 
              size={18} 
              color="#666" 
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text style={{
          color: '#00F5C4',
          fontSize: 14,
          marginBottom: 8,
        }}>
          New Password
        </Text>
        <View style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderRadius: 12,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TextInput
            style={{
              color: '#FFFFFF',
              padding: 16,
              fontSize: 16,
              flex: 1,
            }}
            placeholder="Enter new password"
            placeholderTextColor="#666"
            secureTextEntry={!showPassword}
            value={newPassword}
            onChangeText={setNewPassword}
          />
        </View>
      </View>

      <View style={{ marginBottom: 30 }}>
        <Text style={{
          color: '#00F5C4',
          fontSize: 14,
          marginBottom: 8,
        }}>
          Confirm New Password
        </Text>
        <View style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderRadius: 12,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TextInput
            style={{
              color: '#FFFFFF',
              padding: 16,
              fontSize: 16,
              flex: 1,
            }}
            placeholder="Confirm new password"
            placeholderTextColor="#666"
            secureTextEntry={!showPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>
      </View>

      <TouchableOpacity 
        style={{
          backgroundColor: '#00F5C4',
          padding: 16,
          borderRadius: 12,
          alignItems: 'center',
          marginBottom: 30,
        }}
        onPress={handleChangePassword}
      >
        <Text style={{
          color: '#050A0D',
          fontSize: 16,
          fontWeight: '600',
        }}>
          Update Password
        </Text>
      </TouchableOpacity>

      {/* Additional Security Options */}
      <View style={{
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 16 }}>Two-Factor Authentication</Text>
          <Switch 
            trackColor={{ false: '#767577', true: '#00F5C4' }}
            thumbColor="#f4f3f4"
            onValueChange={() => Alert.alert('Feature coming soon')}
            value={false}
          />
        </View>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: '#FFFFFF', fontSize: 16 }}>Biometric Login</Text>
          <Switch 
            trackColor={{ false: '#767577', true: '#00F5C4' }}
            thumbColor="#f4f3f4"
            onValueChange={() => Alert.alert('Feature coming soon')}
            value={true}
          />
        </View>
      </View>

      {/* Help Section */}
      <Text style={{
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 15,
      }}>
        Help & Support
      </Text>

      <TouchableOpacity 
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          padding: 16,
          borderRadius: 12,
          marginBottom: 10,
        }}
        onPress={() => Alert.alert('Contact support')}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 16 }}>Contact Support</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          padding: 16,
          borderRadius: 12,
          marginBottom: 30,
        }}
        onPress={() => Alert.alert('View FAQs')}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 16 }}>FAQs</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}