import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Pantallas principales

import Index from './index';
import Inicio from './inicio'
import Principal from './principal';
import Postres from './postres';
import Mexicana from './mexicana';
import Italiana from './italiana';
import Saludable from './saludable';
import Nuevas from './nuevas';

// Postres
import Carlota from './carlota';
import Flan from './flan';
import Pastel from './pastel';

// Mexicana
import Tacos from './tacos';
import Pozole from './pozole';
import Tamales from './tamales';

// Italiana
import Pizza from './pizza';
import Pasta from './pasta';
import Lasagna from './lasagna';

// Saludable
import Ensalada from './ensalada';
import Salmon from './salmon';
import Avena from './avena';

// Nuevas
import Sushi from './sushi';
import Ramen from './ramen';
import Waffles from './waffles';

//Guardados
import Guardados from './guardados';
import Agregar from './agregar';

import Configuracion from './configuracion';
import Perfil from './perfil';

const Stack = createNativeStackNavigator();

export default function Conexion() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Index">

        <Stack.Screen name="Index" component={Index} options={{ headerShown: false }} />
     <Stack.Screen
  name="Inicio"
  component={Principal}
  options={{ headerShown:false }}
/>

        {/* Categorías */}
        <Stack.Screen name="Postres" component={Postres} />
        <Stack.Screen name="Mexicana" component={Mexicana} />
        <Stack.Screen name="Italiana" component={Italiana} />
        <Stack.Screen name="Saludable" component={Saludable} />
        <Stack.Screen name="Nuevas" component={Nuevas} />

        {/* Postres */}
        <Stack.Screen name="Carlota" component={Carlota} />
        <Stack.Screen name="Flan" component={Flan} />
        <Stack.Screen name="Pastel" component={Pastel} />

        {/* Mexicana */}
        <Stack.Screen name="Tacos" component={Tacos} />
        <Stack.Screen name="Pozole" component={Pozole} />
        <Stack.Screen name="Tamales" component={Tamales} />

        {/* Italiana */}
        <Stack.Screen name="Pizza" component={Pizza} />
        <Stack.Screen name="Pasta" component={Pasta} />
        <Stack.Screen name="Lasagna" component={Lasagna} />

        {/* Saludable */}
        <Stack.Screen name="Ensalada" component={Ensalada} />
        <Stack.Screen name="Salmon" component={Salmon} />
        <Stack.Screen name="Avena" component={Avena} />

        {/* Nuevas */}
        <Stack.Screen name="Sushi" component={Sushi} />
        <Stack.Screen name="Ramen" component={Ramen} />
        <Stack.Screen name="Waffles" component={Waffles} />
        <Stack.Screen name="Guardados" component={Guardados} />
        <Stack.Screen name="Agregar" component={Agregar} />
        <Stack.Screen name="Configuracion" component={Configuracion} />
    
              


      </Stack.Navigator>
    </NavigationContainer>
  );
}