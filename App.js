import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActionSheetIOS, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [fotoPerfil, setFotoPerfil] = useState(null);

  const tomarFotografia = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') return Alert.alert('Permiso denegado', 'Se requiere acceso a la cámara.');
    
    const res = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 });
    if (!res.canceled) setFotoPerfil(res.assets[0].uri);
  };

  const seleccionarDeGaleria = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return Alert.alert('Permiso denegado', 'Se requiere acceso a la galería.');

    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.8 });
    if (!res.canceled) setFotoPerfil(res.assets[0].uri);
  };

  const abrirOpciones = () => {
    // Si hay foto cargada, agrega la opción de borrar
    const opciones = fotoPerfil 
      ? ['Cancelar', '📷 Tomar foto', '🖼️ Seleccionar de galería', '🗑️ Eliminar foto']
      : ['Cancelar', '📷 Tomar foto', '🖼️ Seleccionar de galería'];

    ActionSheetIOS.showActionSheetWithOptions(
      {
        options: opciones,
        cancelButtonIndex: 0,
        destructiveButtonIndex: fotoPerfil ? 3 : undefined, // Resalta "Eliminar foto" en rojo
        userInterfaceStyle: 'dark',
      },
      (buttonIndex) => {
        if (buttonIndex === 1) tomarFotografia();
        if (buttonIndex === 2) seleccionarDeGaleria();
        if (buttonIndex === 3 && fotoPerfil) setFotoPerfil(null); // Borra la imagen
      }
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>PERFIL DE USUARIO</Text>

        <View style={styles.avatarBorder}>
          <View style={styles.avatarBox}>
            {fotoPerfil ? (
              <Image source={{ uri: fotoPerfil }} style={styles.avatar} />
            ) : (
              <Text style={styles.textoVacio}>Sin foto</Text>
            )}
          </View>
        </View>

        <Text style={styles.username}>YojanCR</Text>
        

        <TouchableOpacity style={styles.btn} onPress={abrirOpciones}>
          <Text style={styles.btnTexto}>Actualizar Foto</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '85%',
    backgroundColor: '#161b22',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#30363d',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  badge: {
    color: '#8b949e',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 20,
  },
  avatarBorder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarBox: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#21262d',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  textoVacio: {
    color: '#8b949e',
    fontSize: 13,
  },
  username: {
    color: '#f0f6fc',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  subtitulo: {
    color: '#007AFF',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 24,
  },
  btn: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  btnTexto: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.5,
  },
});