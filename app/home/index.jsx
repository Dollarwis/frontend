import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#050A0D',
      paddingHorizontal: 16,
    }}>
      <TouchableOpacity
        style={{
          position: 'absolute',
          top: 50,
          right: 20,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          width: 48,
          height: 48,
          borderRadius: 24,
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
        }}
        onPress={() => router.push('/profile')}
      >
        <FontAwesome name="user" size={24} color="#FFFFFF" />
      </TouchableOpacity>
      
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <View style={{
          width: 120,
          height: 120,
          borderRadius: 60,
          backgroundColor: 'rgba(0, 245, 196, 0.1)',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 32,
        }}>
          <View style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: 'rgba(0, 245, 196, 0.2)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <FontAwesome name="globe" size={40} color="#00F5C4" />
          </View>
        </View>
        
        <Text style={{
          fontSize: 28,
          fontWeight: '700',
          color: '#FFFFFF',
          textAlign: 'center',
          marginBottom: 8,
        }}>
          Welcome to GlobalVault
        </Text>
        
        <Text style={{
          fontSize: 18,
          color: '#00F5C4',
          textAlign: 'center',
          opacity: 0.8,
          marginBottom: 40,
        }}>
          Your Universal Identity & Wealth
        </Text>
        
        <TouchableOpacity style={{
          backgroundColor: '#00F5C4',
          paddingVertical: 16,
          paddingHorizontal: 32,
          borderRadius: 24,
          width: '100%',
          maxWidth: 300,
        }}>
          <Text style={{
            color: '#050A0D',
            fontSize: 18,
            fontWeight: '600',
            textAlign: 'center',
          }}>
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}