import { createDrawerNavigator } from "@react-navigation/drawer";
import React from "react";

import Inicio from "./inicio";
import Configuracion from "./configuracion";
import Perfil from './perfil';
import Guardados from "./guardados";
import Agregar from "./agregar";

import Personalizado from "./drawerPerejem";

const Drawer = createDrawerNavigator();

export default function Principal() {

  return (

    <Drawer.Navigator
      drawerContent={(props) =>
        <Personalizado {...props} />
      }
    >

      <Drawer.Screen
        name="Inicio"
        component={Inicio}
      />

      <Drawer.Screen
        name="Configuracion"
        component={Configuracion}
      />

      <Drawer.Screen
        name="Guardados"
        component={Guardados}
      />

      <Drawer.Screen
        name="Agregar"
        component={Agregar}
      />

    </Drawer.Navigator>

  );
}