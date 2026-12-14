
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Direccion de la API desde el emulador Android
const API_URL = 'http://10.0.2.2:8000/api/login';

export default function App() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [exitoso, setExitoso] = useState(false);

  // Validacion y envio de credenciales
  const iniciarSesion = async () => {
    setMensaje('');
    setExitoso(false);

    if (!correo.trim() || !password) {
      setMensaje('Todos los campos son obligatorios.');
      return;
    }

    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(correo.trim())) {
      setMensaje('Ingresa un correo electrónico válido.');
      return;
    }

    setCargando(true);

    try {
      const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          correo: correo.trim(),
          password: password,
        }),
      });

      const datos = await respuesta.json();

      if (respuesta.ok && datos.token) {
        setExitoso(true);
        setMensaje(
          `Inicio de sesión exitoso. Bienvenido, ${datos.cliente.nombre}.`
        );
        setPassword('');
      } else if (respuesta.status === 401) {
        setMensaje('Correo o contraseña incorrectos.');
      } else if (respuesta.status === 422) {
        setMensaje('Verifica los datos ingresados.');
      } else {
        setMensaje('No fue posible iniciar sesión.');
      }
    } catch (error) {
      setMensaje('Error de conexión con el servidor.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={estilos.contenedor}
      behavior="height"
    >
      <StatusBar style="light" />

      <View style={estilos.header}>
        <Text style={estilos.titulo}>TATTOO</Text>
        <Text style={estilos.subtitulo}>STUDIO</Text>
      </View>

      <ScrollView
        contentContainerStyle={estilos.contenido}
        keyboardShouldPersistTaps="handled"
      >
        <View style={estilos.formulario}>
          <Text style={estilos.encabezado}>
            Iniciar sesión
          </Text>

          <Text style={estilos.descripcion}>
            Accede a tu cuenta de Tattoo Studio.
          </Text>

          <Text style={estilos.etiqueta}>
            Correo electrónico
          </Text>

          <TextInput
            style={estilos.entrada}
            placeholder="Ingresa tu correo"
            placeholderTextColor="#888888"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={100}
            value={correo}
            onChangeText={setCorreo}
            editable={!cargando}
          />

          <Text style={estilos.etiqueta}>
            Contraseña
          </Text>

          <TextInput
            style={estilos.entrada}
            placeholder="Ingresa tu contraseña"
            placeholderTextColor="#888888"
            secureTextEntry
            maxLength={72}
            value={password}
            onChangeText={setPassword}
            editable={!cargando}
          />

          <TouchableOpacity
            style={[
              estilos.boton,
              cargando && estilos.botonDeshabilitado,
            ]}
            onPress={iniciarSesion}
            disabled={cargando}
          >
            {cargando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={estilos.textoBoton}>
                Iniciar sesión
              </Text>
            )}
          </TouchableOpacity>

          {mensaje !== '' && (
            <Text
              style={[
                estilos.mensaje,
                exitoso
                  ? estilos.mensajeExitoso
                  : estilos.mensajeError,
              ]}
            >
              {mensaje}
            </Text>
          )}
        </View>

        <Text style={estilos.pie}>
          Tattoo Studio - Aplicación móvil
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Estilos basados en la aplicacion web
const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#111111',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#CC0000',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitulo: {
    fontSize: 18,
    letterSpacing: 6,
    color: '#FFFFFF',
  },
  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    paddingBottom: 40,
  },
  formulario: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 8,
    elevation: 3,
  },
  encabezado: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
    marginBottom: 15,
  },
  descripcion: {
    fontSize: 14,
    color: '#444444',
    textAlign: 'center',
    marginBottom: 25,
  },
  etiqueta: {
    color: '#222222',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  entrada: {
    backgroundColor: '#FFFFFF',
    color: '#222222',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 5,
    padding: 12,
    fontSize: 15,
    marginBottom: 20,
  },
  boton: {
    backgroundColor: '#CC0000',
    padding: 14,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 5,
  },
  botonDeshabilitado: {
    opacity: 0.6,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 15,
  },
  mensaje: {
    marginTop: 15,
    padding: 12,
    borderRadius: 5,
    fontSize: 14,
    textAlign: 'center',
  },
  mensajeExitoso: {
    backgroundColor: '#E5F4E7',
    color: '#216B29',
  },
  mensajeError: {
    backgroundColor: '#FCE4E4',
    color: '#A00000',
  },
  pie: {
    color: '#666666',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 25,
  },
});
