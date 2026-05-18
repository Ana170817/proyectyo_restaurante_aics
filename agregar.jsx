import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
export default function Agregar() {

  const [nombre, setNombre] = useState('');
  const [ingredientes, setIngredientes] = useState('');
  const [preparacion, setPreparacion] = useState('');

  const guardarReceta = () => {

    Alert.alert(
      'Receta Guardada 🍔',
      'Tu receta se guardó correctamente'
    );

    setNombre('');
    setIngredientes('');
    setPreparacion('');
  };

  return (

    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200'
          }}
          style={styles.headerImage}
        />

        <View style={styles.overlay}>

          <Text style={styles.titulo}>
            Agregar Receta
          </Text>

          <Text style={styles.subtitulo}>
            Comparte tu mejor comida 👨‍🍳
          </Text>

        </View>

      </View>

      {/* FORMULARIO */}
      <View style={styles.formContainer}>

        {/* NOMBRE */}
        <Text style={styles.label}>
          Nombre de la receta
        </Text>

        <TextInput
          placeholder="Ejemplo: Pizza Italiana"
          placeholderTextColor="#888"
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
        />

        {/* INGREDIENTES */}
        <Text style={styles.label}>
          Ingredientes
        </Text>

        <TextInput
          placeholder="Escribe los ingredientes..."
          placeholderTextColor="#888"
          multiline
          style={[styles.input, styles.textArea]}
          value={ingredientes}
          onChangeText={setIngredientes}
        />

        {/* PREPARACIÓN */}
        <Text style={styles.label}>
          Preparación
        </Text>

        <TextInput
          placeholder="Explica cómo se prepara..."
          placeholderTextColor="#888"
          multiline
          style={[styles.input, styles.textArea]}
          value={preparacion}
          onChangeText={setPreparacion}
        />

        {/* BOTÓN */}
        <TouchableOpacity
          style={styles.boton}
          onPress={guardarReceta}
        >

          <Ionicons
            name="restaurant-outline"
            size={24}
            color="#fff"
          />

          <Text style={styles.botonTexto}>
            Guardar Receta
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
    height: 260,
  },

  headerImage: {
    width: '100%',
    height: '100%',
  },

  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  titulo: {
    color: '#fff',
    fontSize: 34,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#fff',
    fontSize: 16,
    marginTop: 10,
  },

  formContainer: {
    padding: 22,
    marginTop: -25,
    backgroundColor: '#fff',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
  },

  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    marginTop: 10,
  },

  input: {
    backgroundColor: '#f2f4f8',
    borderRadius: 18,
    padding: 16,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },

  textArea: {
    height: 130,
    textAlignVertical: 'top',
  },

  boton: {
    backgroundColor: '#ff7043',
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 20,
    elevation: 5,
  },

  botonTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },

});