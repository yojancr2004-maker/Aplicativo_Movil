import React, { useState } from 'react';
import { View, Text, Image, Button, Modal, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function PerfilModal() {
  const [fotoPerfil, setFotoPerfil] = useState(null);
  const [visible, setVisible] = useState(false);

  // Seleccionar de Galería
  const seleccionarDeGaleria = async () => {
    setVisible(false);
    try {
      let permiso = await ImagePicker.getMediaLibraryPermissionsAsync();
      if (!permiso.granted && permiso.canAskAgain) {
        permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
      }

      if (!permiso.granted) {
        Alert.alert('Permiso denegado', 'Debes permitir el acceso a la galería desde los ajustes de tu dispositivo.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setFotoPerfil(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error al abrir la galería.');
    }
  };

  // Tomar Foto con Cámara
  const tomarFotografia = async () => {
    setVisible(false);
    try {
      let permiso = await ImagePicker.getCameraPermissionsAsync();
      if (!permiso.granted && permiso.canAskAgain) {
        permiso = await ImagePicker.requestCameraPermissionsAsync();
      }

      if (!permiso.granted) {
        Alert.alert('Permiso denegado', 'Debes permitir el acceso a la cámara desde los ajustes de tu dispositivo.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setFotoPerfil(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error al abrir la cámara.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Vista previa de la imagen */}
      {fotoPerfil ? (
        <Image source={{ uri: fotoPerfil }} style={styles.avatar} />
      ) : (
        <Text style={styles.texto}>No hay fotografía seleccionada</Text>
      )}

      <Button title="Actualizar foto" onPress={() => setVisible(true)} />

      {/* Modal con opciones */}
      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Button title="📷 Tomar foto" onPress={tomarFotografia} />
            <Button title="🖼️ Galería" onPress={seleccionarDeGaleria} />
            <Button title="Cancelar" color="red" onPress={() => setVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 15 },
  avatar: { width: 150, height: 150, borderRadius: 75 },
  texto: { fontSize: 14, color: '#666' },
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  modal: { backgroundColor: '#fff', padding: 20, gap: 10, borderTopLeftRadius: 15, borderTopRightRadius: 15 },
});