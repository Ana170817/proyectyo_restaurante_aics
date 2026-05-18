import React from 'react';

import {
  ScrollView,
  Text,
  Image,
  View,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function Pozole({ navigation }) {

  return (

    <ScrollView style={styles.container}>

      {/* IMAGEN */}
      <Image
        source={{
          uri:'https://productoschata.com/wp-content/uploads/2023/01/pozole-1.jpg'
        }}
        style={styles.image}
      />

      {/* CARD PRINCIPAL */}
      <View style={styles.card}>

        {/* BOTONES */}
        <View style={styles.topButtons}>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              🍳 RECETA
            </Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              MEXICANA
            </Text>
          </View>

        </View>

        {/* TITULO */}
        <Text style={styles.title}>
          Pozole 🍲
        </Text>

        {/* DETALLES */}
        <View style={styles.detailsRow}>

          <Text style={styles.detailText}>
            🍴 6
          </Text>

          <Text style={styles.detailText}>
            🍲 MEDIA
          </Text>

        </View>

        <Text style={styles.timeText}>
          🕒 45 MINUTOS
        </Text>

      </View>

      {/* INGREDIENTES */}
      <View style={styles.sectionCard}>

        <Text style={styles.sectionTitle}>
          Ingredientes 🌽
        </Text>

        <Text style={styles.sectionText}>
          • Maíz{"\n\n"}
          • Carne{"\n\n"}
          • Chile{"\n\n"}
          • Lechuga
        </Text>

      </View>

      {/* PREPARACION */}
      <Text style={styles.stepTitle}>
        Paso a paso
      </Text>

      {/* PASO 1 */}
      <View style={styles.stepCard}>

        <View style={styles.numberCircle}>
          <Text style={styles.numberText}>1</Text>
        </View>

        <Text style={styles.stepText}>
          Cocina el maíz y la carne en una olla con suficiente agua hasta que estén suaves.
        </Text>

      </View>

      {/* PASO 2 */}
      <View style={styles.stepCard}>

        <View style={styles.numberCircle}>
          <Text style={styles.numberText}>2</Text>
        </View>

        <Text style={styles.stepText}>
          Prepara la salsa de chile y agrégala al pozole para darle sabor y color.
        </Text>

      </View>

      {/* PASO 3 */}
      <View style={styles.stepCard}>

        <View style={styles.numberCircle}>
          <Text style={styles.numberText}>3</Text>
        </View>

        <Text style={styles.stepText}>
          Sirve caliente y agrega lechuga, cebolla y limón al gusto.
        </Text>

      </View>

      {/* BOTON GUARDAR */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Guardados')}
      >
        <Text style={styles.buttonText}>
          Guardar receta 📚
        </Text>
      </TouchableOpacity>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#f7f7f7'
  },

  image:{
    width:'100%',
    height:260,
    borderBottomLeftRadius:30,
    borderBottomRightRadius:30,
  },

  card:{
    backgroundColor:'#fff',
    margin:20,
    borderRadius:30,
    padding:20,
    borderWidth:2,
    borderColor:'#d9e3e5',

    elevation:4,
  },

  topButtons:{
    flexDirection:'row',
    flexWrap:'wrap',
    marginBottom:15,
  },

  badge:{
    borderWidth:2,
    borderColor:'#163B5B',
    borderRadius:30,
    paddingVertical:8,
    paddingHorizontal:18,
    marginRight:10,
    marginBottom:10,
  },

  badgeText:{
    color:'#163B5B',
    fontWeight:'bold',
    fontSize:15,
  },

  title:{
    fontSize:32,
    fontWeight:'bold',
    color:'#163B5B',
    marginBottom:15,
  },

  detailsRow:{
    flexDirection:'row',
    marginBottom:12,
  },

  detailText:{
    fontSize:18,
    color:'#42515c',
    fontWeight:'600',
    marginRight:30,
  },

  timeText:{
    fontSize:20,
    color:'#163B5B',
    fontWeight:'bold',
  },

  sectionCard:{
    backgroundColor:'#eef2f3',
    marginHorizontal:20,
    borderRadius:30,
    padding:25,
    marginBottom:25,
  },

  sectionTitle:{
    fontSize:34,
    fontWeight:'bold',
    color:'#163B5B',
    marginBottom:20,
  },

  sectionText:{
    fontSize:22,
    lineHeight:40,
    color:'#2d3748',
  },

  stepTitle:{
    fontSize:38,
    fontWeight:'bold',
    color:'#163B5B',
    textAlign:'center',
    marginBottom:25,
    marginTop:10,
  },

  stepCard:{
    backgroundColor:'#f2f4f5',
    marginHorizontal:20,
    borderRadius:30,
    padding:25,
    marginBottom:25,
  },

  numberCircle:{
    width:70,
    height:70,
    borderRadius:35,
    backgroundColor:'#fff',
    justifyContent:'center',
    alignItems:'center',
    marginBottom:25,
  },

  numberText:{
    fontSize:28,
    fontWeight:'bold',
    color:'#163B5B',
  },

  stepText:{
    fontSize:22,
    lineHeight:38,
    color:'#2d3748',
  },

  button:{
    backgroundColor:'#163B5B',
    margin:20,
    paddingVertical:18,
    borderRadius:40,
    alignItems:'center',
    marginBottom:40,
  },

  buttonText:{
    color:'#fff',
    fontSize:22,
    fontWeight:'bold',
  },

});