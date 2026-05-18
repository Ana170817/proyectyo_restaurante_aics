import React from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  View,
  StyleSheet,
} from 'react-native';

export default function Nuevas({ navigation }) {
  return (
    <ScrollView style={styles.container}>

      {/* TITULO */}
      <Text style={styles.title}>
        Nuevas 🍜
      </Text>

      {/* ================= SUSHI ================= */}
      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1000'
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
                NUEVAS RECETAS
              </Text>
            </View>

          </View>

          <Text style={styles.foodTitle}>
            Sushi
          </Text>

          <View style={styles.detailsRow}>

            <Text style={styles.detailText}>
              🍴 4
            </Text>

            <Text style={styles.detailText}>
              🍲 MEDIA
            </Text>

          </View>

          <Text style={styles.timeText}>
            🕒 35 MINUTOS
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Sushi')}
          >
            <Text style={styles.buttonText}>
              Cocinar ahora
            </Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* ================= RAMEN ================= */}
      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?q=80&w=1000'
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
                NUEVAS RECETAS
              </Text>
            </View>

          </View>

          <Text style={styles.foodTitle}>
            Ramen
          </Text>

          <View style={styles.detailsRow}>

            <Text style={styles.detailText}>
              🍴 2
            </Text>

            <Text style={styles.detailText}>
              🍲 MEDIA
            </Text>

          </View>

          <Text style={styles.timeText}>
            🕒 30 MINUTOS
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Ramen')}
          >
            <Text style={styles.buttonText}>
              Cocinar ahora
            </Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* ================= WAFFLES ================= */}
      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?q=80&w=1000'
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
                NUEVAS RECETAS
              </Text>
            </View>

          </View>

          <Text style={styles.foodTitle}>
            Waffles
          </Text>

          <View style={styles.detailsRow}>

            <Text style={styles.detailText}>
              🍴 3
            </Text>

            <Text style={styles.detailText}>
              🍲 FÁCIL
            </Text>

          </View>

          <Text style={styles.timeText}>
            🕒 15 MINUTOS
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Waffles')}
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