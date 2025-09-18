import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const Dashboard = () => {
  const router = useRouter();

  // Sample debtors data - replace with your actual data
  const debtors = [
    { id: '1', name: 'John Doe', amount: 1500, dueDate: '2024-08-15', status: 'overdue' },
    { id: '2', name: 'Jane Smith', amount: 2300, dueDate: '2024-08-20', status: 'pending' },
    { id: '3', name: 'Mike Johnson', amount: 850, dueDate: '2024-08-25', status: 'pending' },
    { id: '4', name: 'Sarah Wilson', amount: 3200, dueDate: '2024-07-30', status: 'overdue' },
    { id: '5', name: 'David Brown', amount: 1200, dueDate: '2024-09-01', status: 'upcoming' },
  ];

  const totalDebt = debtors.reduce((sum, debtor) => sum + debtor.amount, 0);
  const overdueCount = debtors.filter(debtor => debtor.status === 'overdue').length;

  const getStatusColor = (status) => {
    switch (status) {
      case 'overdue': return '#FF4444';
      case 'pending': return '#FFA500';
      case 'upcoming': return '#00F5C4';
      default: return '#FFFFFF';
    }
  };

  const renderDebtorItem = ({ item }) => (
    <TouchableOpacity style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: getStatusColor(item.status),
    }}>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#FFFFFF',
        }}>
          {item.name}
        </Text>
        <Text style={{
          fontSize: 16,
          fontWeight: '700',
          color: '#00F5C4',
        }}>
          ${item.amount.toLocaleString()}
        </Text>
      </View>
      
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Text style={{
          fontSize: 14,
          color: '#FFFFFF',
          opacity: 0.7,
        }}>
          Due: {item.dueDate}
        </Text>
        <Text style={{
          fontSize: 12,
          fontWeight: '600',
          color: getStatusColor(item.status),
          textTransform: 'uppercase',
        }}>
          {item.status}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#050A0D',
      paddingHorizontal: 16,
    }}>
      {/* Profile Button */}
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

      <ScrollView style={{ flex: 1, marginTop: 100 }}>
        {/* Header Section */}
        <View style={{
          alignItems: 'center',
          marginBottom: 32,
        }}>
          <View style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: 'rgba(0, 245, 196, 0.1)',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <View style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: 'rgba(0, 245, 196, 0.2)',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <FontAwesome name="money" size={30} color="#00F5C4" />
            </View>
          </View>
          
          <Text style={{
            fontSize: 24,
            fontWeight: '700',
            color: '#FFFFFF',
            textAlign: 'center',
            marginBottom: 8,
          }}>
            Debtors Dashboard
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: '#00F5C4',
            textAlign: 'center',
            opacity: 0.8,
          }}>
            Manage Your Outstanding Debts
          </Text>
        </View>

        {/* Summary Cards */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 24,
        }}>
          <View style={{
            flex: 1,
            backgroundColor: 'rgba(0, 245, 196, 0.1)',
            padding: 16,
            borderRadius: 12,
            marginRight: 8,
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: 14,
              color: '#00F5C4',
              opacity: 0.8,
              marginBottom: 4,
            }}>
              Total Debt
            </Text>
            <Text style={{
              fontSize: 20,
              fontWeight: '700',
              color: '#FFFFFF',
            }}>
              ${totalDebt.toLocaleString()}
            </Text>
          </View>
          
          <View style={{
            flex: 1,
            backgroundColor: 'rgba(255, 68, 68, 0.1)',
            padding: 16,
            borderRadius: 12,
            marginLeft: 8,
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: 14,
              color: '#FF4444',
              opacity: 0.8,
              marginBottom: 4,
            }}>
              Overdue
            </Text>
            <Text style={{
              fontSize: 20,
              fontWeight: '700',
              color: '#FFFFFF',
            }}>
              {overdueCount}
            </Text>
          </View>
        </View>

        {/* Debtors List Header */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: '#FFFFFF',
          }}>
            Debtors ({debtors.length})
          </Text>
          
          <TouchableOpacity style={{
            backgroundColor: '#00F5C4',
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderRadius: 20,
          }}>
            <Text style={{
              color: '#050A0D',
              fontSize: 14,
              fontWeight: '600',
            }}>
              Add New
            </Text>
          </TouchableOpacity>
        </View>

        {/* Debtors List */}
        <FlatList
          data={debtors}
          renderItem={renderDebtorItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          style={{ marginBottom: 20 }}
        />
      </ScrollView>
    </View>
  );
};

export default Dashboard;