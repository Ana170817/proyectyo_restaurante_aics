import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';

export default function Index({ navigation }) {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836'
      }}
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
    >
      <View
        style={{
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: 30,
          borderRadius: 20,
          alignItems: 'center'
        }}
      >
        <Text style={{ fontSize: 42, color: '#fff', fontWeight: 'bold' }}>
          Sabor & Aroma ☕
        </Text>

        <Text style={{ fontSize: 18, color: '#fff', marginTop: 10 }}>
          Bienvenido 🍽️
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('Inicio')}
          style={{
            marginTop: 25,
            backgroundColor: '#6d4c41',
            paddingVertical: 12,
            paddingHorizontal: 25,
            borderRadius: 20
          }}
        >
          <Text style={{ color: '#fff', fontSize: 20 }}>
            Entrar ☕
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}