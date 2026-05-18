import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import {
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';

import { Ionicons } from '@expo/vector-icons';
export default function CustomDrawer(props) {

  return (

    <View style={{ flex: 1 }}>

      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          backgroundColor: '#82AEEB'
        }}
      >

        {/* PERFIL */}
        <View style={styles.profileContainer}>

          <Image
            source={{ uri: 'https://i.pravatar.cc/300' }}
            style={styles.avatar}
          />

          <Text style={styles.username}>
            Hola, Juan
          </Text>

          <Text style={styles.subText}>
            App de Cocina
          </Text>

        </View>

        {/* MENÚ */}
        <View style={styles.menuContainer}>

          {/* INICIO */}
          <DrawerItem
            label={'Inicio'}

            onPress={() =>
              props.navigation.navigate('Inicio')
            }

            icon={({ color, size }) => (
              <Ionicons
                name="home-outline"
                color={color}
                size={size}
              />
            )}

            labelStyle={styles.label}
            style={styles.item}
          />

          {/* CONFIGURACIÓN */}
          <DrawerItem
            label={'Configuración'}

            onPress={() =>
              props.navigation.navigate('Configuracion')
            }

            icon={({ color, size }) => (
              <Ionicons
                name="settings-outline"
                color={color}
                size={size}
              />
            )}

            labelStyle={styles.label}
            style={styles.item}
          />



          {/* GUARDADOS */}
          <DrawerItem
            label={'Guardados'}

            onPress={() =>
              props.navigation.navigate('Guardados')
            }

            icon={({ color, size }) => (
            <Ionicons
                name="bookmark-outline"
                color={color}
                size={size}
              />
            )}

            labelStyle={styles.label}
            style={styles.item}
          />

          {/* AGREGAR RECETA */}
          <DrawerItem
            label={'Agregar Receta'}

            onPress={() =>
              props.navigation.navigate('Agregar')
            }

            icon={({ color, size }) => (
              <Ionicons
                name="add-circle-outline"
                color={color}
                size={size}
              />
            )}

            labelStyle={styles.label}
            style={styles.item}
          />

        </View>

      </DrawerContentScrollView>

      {/* CERRAR SESIÓN */}
      <View style={styles.logoutSection}>

        <TouchableOpacity
          onPress={() => alert('Cerrar sesión')}
        >

          <View style={styles.logoutRow}>

            <Ionicons
              name="exit-outline"
              size={22}
              color="#444"
            />

            <Text style={styles.logoutText}>
              Cerrar sesión
            </Text>

          </View>

        </TouchableOpacity>

      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  profileContainer: {
    paddingVertical: 35,
    alignItems: 'center',
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 10,
  },

  username: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  subText: {
    color: '#eef4ff',
    fontSize: 14,
    marginTop: 5,
  },

  menuContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingTop: 15,
    minHeight: 600,
  },

  item: {
    borderRadius: 18,
    marginHorizontal: 8,
    marginVertical: 4,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
  },

  logoutSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
  },

  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoutText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
  },

});