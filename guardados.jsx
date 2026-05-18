// =======================
// GUARDADOS.JSX
// =======================

import React from 'react';

import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet
} from 'react-native';

export default function Guardados(){

  return(

    <ScrollView style={styles.container}>

      {/* TITULO */}
      <Text style={styles.title}>
        Recetas Guardadas 📚
      </Text>

      {/* ================= CARLOTA ================= */}
      <View style={styles.card}>

        <Image
          source={{
            uri:'https://tse1.mm.bing.net/th/id/OIP.WNxTZD4sdkkQ_bGDnjXkMAHaE8?pid=Api&P=0&h=180'
          }}
          style={styles.image}
        />

        <View style={styles.infoContainer}>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              POSTRE
            </Text>
          </View>

          <Text style={styles.foodTitle}>
            Carlota 🍋
          </Text>

          <Text style={styles.description}>
            Postre delicioso y refrescante.
          </Text>

        </View>

      </View>

      {/* ================= PIZZA ================= */}
      <View style={styles.card}>

        <Image
          source={{
            uri:'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000'
          }}
          style={styles.image}
        />

        <View style={styles.infoContainer}>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              ITALIANA
            </Text>
          </View>

          <Text style={styles.foodTitle}>
            Pizza 🍕
          </Text>

          <Text style={styles.description}>
            Pizza italiana tradicional.
          </Text>

        </View>

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#f7f7f7',
  },

  title:{
    fontSize:34,
    fontWeight:'bold',
    textAlign:'center',
    marginTop:30,
    marginBottom:20,
    color:'#163B5B',
  },

  card:{
    backgroundColor:'#fff',
    marginHorizontal:20,
    marginBottom:25,
    borderRadius:30,
    overflow:'hidden',
    borderWidth:2,
    borderColor:'#d9e3e5',

    elevation:4,
  },

  image:{
    width:'100%',
    height:200,
  },

  infoContainer:{
    padding:20,
  },

  badge:{
    borderWidth:2,
    borderColor:'#163B5B',
    borderRadius:30,
    paddingVertical:8,
    paddingHorizontal:18,
    alignSelf:'flex-start',
    marginBottom:15,
  },

  badgeText:{
    color:'#163B5B',
    fontWeight:'bold',
    fontSize:15,
  },

  foodTitle:{
    fontSize:28,
    fontWeight:'bold',
    color:'#163B5B',
    marginBottom:10,
  },

  description:{
    fontSize:18,
    color:'#42515c',
    lineHeight:30,
  },

});