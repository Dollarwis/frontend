import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const Transactions = () => {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Sample transactions data - replace with your actual data
  const transactions = [
    { 
      id: '1', 
      type: 'income', 
      title: 'Payment Received', 
      description: 'From John Doe', 
      amount: 1500, 
      date: '2024-07-30', 
      time: '10:30 AM',
      category: 'debt_collection'
    },
    { 
      id: '2', 
      type: 'expense', 
      title: 'Office Supplies', 
      description: 'Stationery & Equipment', 
      amount: 250, 
      date: '2024-07-29', 
      time: '2:15 PM',
      category: 'business'
    },
    { 
      id: '3', 
      type: 'income', 
      title: 'Service Payment', 
      description: 'Consulting Fee', 
      amount: 3200, 
      date: '2024-07-28', 
      time: '11:45 AM',
      category: 'service'
    },
    { 
      id: '4', 
      type: 'expense', 
      title: 'Utility Bill', 
      description: 'Electricity & Water', 
      amount: 180, 
      date: '2024-07-27', 
      time: '9:20 AM',
      category: 'utilities'
    },
    { 
      id: '5', 
      type: 'income', 
      title: 'Debt Recovery', 
      description: 'From Sarah Wilson', 
      amount: 800, 
      date: '2024-07-26', 
      time: '4:30 PM',
      category: 'debt_collection'
    },
    { 
      id: '6', 
      type: 'expense', 
      title: 'Marketing', 
      description: 'Social Media Ads', 
      amount: 450, 
      date: '2024-07-25', 
      time: '1:10 PM',
      category: 'marketing'
    },
  ];

  const filteredTransactions = selectedFilter === 'all' 
    ? transactions 
    : transactions.filter(t => t.type === selectedFilter);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  const getTransactionIcon = (category, type) => {
    const icons = {
      debt_collection: 'money',
      service: 'briefcase',
      business: 'building',
      utilities: 'bolt',
      marketing: 'bullhorn',
      default: type === 'income' ? 'arrow-down' : 'arrow-up'
    };
    return icons[category] || icons.default;
  };

  const filterButtons = [
    { key: 'all', label: 'All', icon: 'list' },
    { key: 'income', label: 'Income', icon: 'arrow-down' },
    { key: 'expense', label: 'Expense', icon: 'arrow-up' },
  ];

  const renderTransactionItem = ({ item }) => (
    <TouchableOpacity style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
    }}>
      <View style={{
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: item.type === 'income' 
          ? 'rgba(0, 245, 196, 0.2)' 
          : 'rgba(255, 68, 68, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
      }}>
        <FontAwesome 
          name={getTransactionIcon(item.category, item.type)} 
          size={20} 
          color={item.type === 'income' ? '#00F5C4' : '#FF4444'} 
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#FFFFFF',
          marginBottom: 4,
        }}>
          {item.title}
        </Text>
        <Text style={{
          fontSize: 14,
          color: 'rgba(255, 255, 255, 0.7)',
          marginBottom: 4,
        }}>
          {item.description}
        </Text>
        <Text style={{
          fontSize: 12,
          color: 'rgba(255, 255, 255, 0.5)',
        }}>
          {item.date} • {item.time}
        </Text>
      </View>

      <Text style={{
        fontSize: 16,
        fontWeight: '700',
        color: item.type === 'income' ? '#00F5C4' : '#FF4444',
      }}>
        {item.type === 'income' ? '+' : '-'}${item.amount.toLocaleString()}
      </Text>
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
              <FontAwesome name="exchange" size={30} color="#00F5C4" />
            </View>
          </View>
          
          <Text style={{
            fontSize: 24,
            fontWeight: '700',
            color: '#FFFFFF',
            textAlign: 'center',
            marginBottom: 8,
          }}>
            Transactions
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: '#00F5C4',
            textAlign: 'center',
            opacity: 0.8,
          }}>
            Track Your Financial Activity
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
            marginRight: 4,
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: 12,
              color: '#00F5C4',
              opacity: 0.8,
              marginBottom: 4,
            }}>
              Income
            </Text>
            <Text style={{
              fontSize: 16,
              fontWeight: '700',
              color: '#FFFFFF',
            }}>
              ${totalIncome.toLocaleString()}
            </Text>
          </View>
          
          <View style={{
            flex: 1,
            backgroundColor: 'rgba(255, 68, 68, 0.1)',
            padding: 16,
            borderRadius: 12,
            marginHorizontal: 4,
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: 12,
              color: '#FF4444',
              opacity: 0.8,
              marginBottom: 4,
            }}>
              Expenses
            </Text>
            <Text style={{
              fontSize: 16,
              fontWeight: '700',
              color: '#FFFFFF',
            }}>
              ${totalExpenses.toLocaleString()}
            </Text>
          </View>

          <View style={{
            flex: 1,
            backgroundColor: netBalance >= 0 
              ? 'rgba(0, 245, 196, 0.1)' 
              : 'rgba(255, 68, 68, 0.1)',
            padding: 16,
            borderRadius: 12,
            marginLeft: 4,
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: 12,
              color: netBalance >= 0 ? '#00F5C4' : '#FF4444',
              opacity: 0.8,
              marginBottom: 4,
            }}>
              Net
            </Text>
            <Text style={{
              fontSize: 16,
              fontWeight: '700',
              color: '#FFFFFF',
            }}>
              ${Math.abs(netBalance).toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Filter Buttons */}
        <View style={{
          flexDirection: 'row',
          marginBottom: 24,
        }}>
          {filterButtons.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={{
                flex: 1,
                backgroundColor: selectedFilter === filter.key 
                  ? '#00F5C4' 
                  : 'rgba(255, 255, 255, 0.1)',
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderRadius: 20,
                marginHorizontal: 4,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => setSelectedFilter(filter.key)}
            >
              <FontAwesome 
                name={filter.icon} 
                size={16} 
                color={selectedFilter === filter.key ? '#050A0D' : '#FFFFFF'} 
                style={{ marginRight: 8 }}
              />
              <Text style={{
                color: selectedFilter === filter.key ? '#050A0D' : '#FFFFFF',
                fontSize: 14,
                fontWeight: '600',
              }}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Add Transaction Button */}
        <TouchableOpacity style={{
          backgroundColor: '#00F5C4',
          paddingVertical: 16,
          paddingHorizontal: 24,
          borderRadius: 24,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 24,
        }}>
          <FontAwesome name="plus" size={16} color="#050A0D" style={{ marginRight: 8 }} />
          <Text style={{
            color: '#050A0D',
            fontSize: 16,
            fontWeight: '600',
          }}>
            Add Transaction
          </Text>
        </TouchableOpacity>

        {/* Transactions List Header */}
        <Text style={{
          fontSize: 18,
          fontWeight: '600',
          color: '#FFFFFF',
          marginBottom: 16,
        }}>
          Recent Transactions ({filteredTransactions.length})
        </Text>

        {/* Transactions List */}
        <FlatList
          data={filteredTransactions}
          renderItem={renderTransactionItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          style={{ marginBottom: 20 }}
        />
      </ScrollView>
    </View>
  );
};

export default Transactions;