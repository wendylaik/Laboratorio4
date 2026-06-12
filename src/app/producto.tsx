import { Image } from 'expo-image';
import { addDoc, collection } from 'firebase/firestore';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { db } from '../service/firebaseConfig';

export default function ProductoScreen() {

  const [nombre, setNombre] = useState('');
  const [codigo, setCodigo] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [fechaCaducidad, setFechaCaducidad] = useState('');
  const router = useRouter();

  const guardarProducto = async () => {
    try {
      await addDoc(collection(db, 'product'), {
        nombre,
        codigo,
        cantidad,
        fechaCaducidad,
      });

      Alert.alert('Éxito', 'Producto guardado');

      setNombre('');
      setCodigo('');
      setCantidad('');
      setFechaCaducidad('');

      router.back();

    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar');
    }
  };

  return (
    <View style={styles.container}>

      <Image
        source={require('@/assets/images/imagef.png')}
        style={styles.topImage}
        contentFit="cover"
      />

      <View style={styles.card}>
        <Text style={styles.title}>Productos</Text>

        <TextInput
          placeholder="Nombre Producto"
          value={nombre}
          onChangeText={setNombre}
          style={styles.input}
        />

        <TextInput
          placeholder="Código Producto"
          value={codigo}
          onChangeText={setCodigo}
          style={styles.input}
        />

        <TextInput
          placeholder="Cantidad"
          value={cantidad}
          onChangeText={setCantidad}
          style={styles.input}
        />

        <TextInput
          placeholder="Fecha caducidad"
          value={fechaCaducidad}
          onChangeText={setFechaCaducidad}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={guardarProducto}
        >
          <Text style={styles.buttonText}>Guardar</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
  },

  topImage: {
    width: '100%',
    height: 180,
  },

  card: {
    width: '85%',
    backgroundColor: '#d9d9d9',
    marginTop: -20,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#9b1c1c',
    width: '70%',
    padding: 14,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
