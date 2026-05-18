import React from 'react';

import {
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
export default function Inicio({ navigation }) {

  return (

    <ScrollView style={{ backgroundColor: '#fff8f3' }}>

      {/* BARRA SUPERIOR */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingTop: 20,
        }}
      >


      </View>

      {/* TÍTULO */}
      <Text
        style={{
          fontSize: 34,
          fontWeight: 'bold',
          textAlign: 'center',
          margin: 20,
          color: '#6d4c41'
        }}
      >
        Menú Principal 🍽️
      </Text>

      {/* POSTRES */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Postres')}
      >

        <View
          style={{
            margin: 20,
            backgroundColor: '#fff',
            borderRadius: 25,
            overflow: 'hidden',
            elevation: 6,
          }}
        >

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e'
            }}

            style={{
              width: '100%',
              height: 180
            }}
          />

          <Text
            style={{
              fontSize: 24,
              padding: 15,
              fontWeight: 'bold',
              color: '#6d4c41'
            }}
          >
            Postres 🍰
          </Text>

        </View>

      </TouchableOpacity>

      {/* MEXICANA */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Mexicana')}
      >

        <View
          style={{
            margin: 20,
            backgroundColor: '#fff',
            borderRadius: 25,
            overflow: 'hidden',
            elevation: 6,
          }}
        >

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b'
            }}

            style={{
              width: '100%',
              height: 180
            }}
          />

          <Text
            style={{
              fontSize: 24,
              padding: 15,
              fontWeight: 'bold',
              color: '#6d4c41'
            }}
          >
            Mexicana 🌮
          </Text>

        </View>

      </TouchableOpacity>

      {/* ITALIANA */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Italiana')}
      >

        <View
          style={{
            margin: 20,
            backgroundColor: '#fff',
            borderRadius: 25,
            overflow: 'hidden',
            elevation: 6,
          }}
        >

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1513104890138-7c749659a591'
            }}

            style={{
              width: '100%',
              height: 180
            }}
          />

          <Text
            style={{
              fontSize: 24,
              padding: 15,
              fontWeight: 'bold',
              color: '#6d4c41'
            }}
          >
            Italiana 🍕
          </Text>

        </View>

      </TouchableOpacity>

      {/* SALUDABLE */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Saludable')}
      >

        <View
          style={{
            margin: 20,
            backgroundColor: '#fff',
            borderRadius: 25,
            overflow: 'hidden',
            elevation: 6,
          }}
        >

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1547592180-85f173990554'
            }}

            style={{
              width: '100%',
              height: 180
            }}
          />

          <Text
            style={{
              fontSize: 24,
              padding: 15,
              fontWeight: 'bold',
              color: '#6d4c41'
            }}
          >
            Saludable 🥗
          </Text>

        </View>

      </TouchableOpacity>

      {/* NUEVAS */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Nuevas')}
      >

        <View
          style={{
            margin: 20,
            backgroundColor: '#fff',
            borderRadius: 25,
            overflow: 'hidden',
            elevation: 6,
            marginBottom: 40,
          }}
        >

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d'
            }}

            style={{
              width: '100%',
              height: 180
            }}
          />

          <Text
            style={{
              fontSize: 24,
              padding: 15,
              fontWeight: 'bold',
              color: '#6d4c41'
            }}
          >
            Nuevas 🍜
          </Text>

        </View>

      </TouchableOpacity>

    </ScrollView>

  );
}