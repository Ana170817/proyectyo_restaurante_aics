import React from 'react';
import { View, Text } from 'react-native';

export default function Configuracion() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Configuración ⚙️</Text>
      <Text>Notificaciones: Activadas 🔔</Text>
    </View>
  );
}