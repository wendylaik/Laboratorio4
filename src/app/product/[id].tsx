import { useLocalSearchParams, useRouter } from 'expo-router';
import { deleteDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { db } from '../../service/firebaseConfig';

export default function ProductDetailScreen() {

  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [fechaCaducidad, setFechaCaducidad] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const cargarProducto = async () => {

      const snap = await getDoc(
        doc(db, 'product', id)
      );

      if (snap.exists()) {

        setNombre(snap.data().nombre);
        setCantidad(snap.data().cantidad);
        setFechaCaducidad(
          snap.data().fechaCaducidad
        );
      }

      setLoading(false);
    };

    cargarProducto();

  }, [id]);

  const guardarCambios = async () => {

    try {

      await updateDoc(
        doc(db, 'product', id),
        {
          nombre,
          cantidad,
          fechaCaducidad,
        }
      );

      Alert.alert(
        'Éxito',
        'Producto actualizado'
      );

      router.back();

    } catch {

      Alert.alert(
        'Error',
        'No se pudo actualizar'
      );
    }
  };

  const eliminarProducto = () => {

    Alert.alert(
      'Eliminar',
      '¿Desea eliminar este producto?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',

          onPress: async () => {

            await deleteDoc(
              doc(db, 'product', id)
            );

           // router.replace(
          //    '/listarProductos'
         //   );
          },
        },
      ]
    );
  };

  if (loading) {
    return <Text>Cargando...</Text>;
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Editar Producto
      </Text>

      <TextInput
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />

      <TextInput
        value={cantidad}
        onChangeText={setCantidad}
        style={styles.input}
      />

      <TextInput
        value={fechaCaducidad}
        onChangeText={setFechaCaducidad}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={guardarCambios}
      >
        <Text style={styles.buttonText}>
          Guardar cambios
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={eliminarProducto}
      >
        <Text style={styles.buttonText}>
          Eliminar producto
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 10,
  },

  button: {
    backgroundColor: '#9b1c1c',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  deleteButton: {
    backgroundColor: '#cc0000',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});