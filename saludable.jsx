import React from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  View,
  StyleSheet,
} from 'react-native';

export default function Saludable({ navigation }) {
  return (
    <ScrollView style={styles.container}>

      {/* TITULO */}
      <Text style={styles.title}>
        Saludable 🥗
      </Text>

      {/* ================= ENSALADA ================= */}
      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=1000'
          }}
          style={styles.image}
        />

        <View style={styles.infoContainer}>

          <View style={styles.topButtons}>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                🍳 RECETA
              </Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                COMIDA SALUDABLE
              </Text>
            </View>

          </View>

          <Text style={styles.foodTitle}>
            Ensalada
          </Text>

          <View style={styles.detailsRow}>

            <Text style={styles.detailText}>
              🍴 2
            </Text>

            <Text style={styles.detailText}>
              🍲 FÁCIL
            </Text>

          </View>

          <Text style={styles.timeText}>
            🕒 10 MINUTOS
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Ensalada')}
          >
            <Text style={styles.buttonText}>
              Cocinar ahora
            </Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* ================= SALMON ================= */}
      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1000'
          }}
          style={styles.image}
        />

        <View style={styles.infoContainer}>

          <View style={styles.topButtons}>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                🍳 RECETA
              </Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                COMIDA SALUDABLE
              </Text>
            </View>

          </View>

          <Text style={styles.foodTitle}>
            Salmón
          </Text>

          <View style={styles.detailsRow}>

            <Text style={styles.detailText}>
              🍴 3
            </Text>

            <Text style={styles.detailText}>
              🍲 MEDIA
            </Text>

          </View>

          <Text style={styles.timeText}>
            🕒 25 MINUTOS
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Salmon')}
          >
            <Text style={styles.buttonText}>
              Cocinar ahora
            </Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* ================= AVENA ================= */}
      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?q=80&w=1000'
          }}
          style={styles.image}
        />

        <View style={styles.infoContainer}>

          <View style={styles.topButtons}>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                🍳 RECETA
              </Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                COMIDA SALUDABLE
              </Text>
            </View>

          </View>

          <Text style={styles.foodTitle}>
            Avena
          </Text>

          <View style={styles.detailsRow}>

            <Text style={styles.detailText}>
              🍴 1
            </Text>

            <Text style={styles.detailText}>
              🍲 FÁCIL
            </Text>

          </View>

          <Text style={styles.timeText}>
            🕒 8 MINUTOS
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Avena')}
          >
            <Text style={styles.buttonText}>
              Cocinar ahora
            </Text>
          </TouchableOpacity>

        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#163B5B',
    textAlign: 'center',
    marginVertical: 20,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 18,
    marginBottom: 25,
    borderRadius: 30,
    padding: 18,
    borderWidth: 2,
    borderColor: '#d9e3e5',

    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 20,
  },

  infoContainer: {
    marginTop: 15,
  },

  topButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },

  badge: {
    borderWidth: 2,
    borderColor: '#163B5B',
    borderRadius: 30,
    paddingVertical: 8,
    paddingHorizontal: 18,
    marginRight: 10,
    marginBottom: 10,
  },

  badgeText: {
    color: '#163B5B',
    fontWeight: 'bold',
    fontSize: 15,
  },

  foodTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#163B5B',
    marginBottom: 15,
  },

  detailsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },

  detailText: {
    fontSize: 18,
    color: '#42515c',
    fontWeight: '600',
    marginRight: 30,
  },

  timeText: {
    fontSize: 20,
    color: '#163B5B',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#163B5B',
    paddingVertical: 16,
    borderRadius: 40,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

});