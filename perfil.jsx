import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
export default function Perfil({ navigation }) {

  return (

    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <Image
          source={{ uri: 'https://i.pravatar.cc/300' }}
          style={styles.avatar}
        />

        <Text style={styles.nombre}>
          Juan Pérez
        </Text>

        <Text style={styles.usuario}>
          @juanchef
        </Text>

      </View>

      {/* INFORMACIÓN */}
      <View style={styles.infoContainer}>

        {/* CORREO */}
        <View style={styles.card}>

          <View style={styles.row}>

            <View style={styles.iconBox}>
              <Icon
                name="mail-outline"
                size={22}
                color="#fff"
              />
            </View>

            <View>
              <Text style={styles.label}>
                Correo
              </Text>

              <Text style={styles.info}>
                juan@gmail.com
              </Text>
            </View>

          </View>

        </View>

        {/* PROFESIÓN */}
        <View style={styles.card}>

          <View style={styles.row}>

            <View style={styles.iconBox}>
              <Icon
                name="restaurant-outline"
                size={22}
                color="#fff"
              />
            </View>

            <View>
              <Text style={styles.label}>
                Profesión
              </Text>

              <Text style={styles.info}>
                Chef de recetas
              </Text>
            </View>

          </View>

        </View>

        {/* UBICACIÓN */}
        <View style={styles.card}>

          <View style={styles.row}>

            <View style={styles.iconBox}>
              <Ionicons
                name="location-outline"
                size={22}
                color="#fff"
              />
            </View>

            <View>
              <Text style={styles.label}>
                Ubicación
              </Text>

              <Text style={styles.info}>
                México
              </Text>
            </View>

          </View>

        </View>

        {/* BOTÓN CONFIGURACIÓN */}
        <TouchableOpacity
          style={styles.boton2}
          onPress={() => navigation.navigate('Configuracion')}
        >

          <Ionicons
            name="settings-outline"
            size={22}
            color="#4b6cb7"
          />

          <Text style={styles.botonTexto2}>
            Configuración
          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },

  header: {
    backgroundColor: '#82AEEB',
    paddingTop: 50,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    elevation: 8,
  },

  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 5,
    borderColor: '#fff',
    marginBottom: 15,
  },

  nombre: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },

  usuario: {
    fontSize: 16,
    color: '#eef4ff',
    marginTop: 5,
  },

  infoContainer: {
    padding: 20,
    marginTop: 10,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 5,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    backgroundColor: '#4b6cb7',
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  label: {
    fontSize: 14,
    color: '#777',
  },

  info: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    marginTop: 2,
  },

  boton2: {
    backgroundColor: '#fff',
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#4b6cb7',
    elevation: 3,
  },

  botonTexto2: {
    color: '#4b6cb7',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },

});