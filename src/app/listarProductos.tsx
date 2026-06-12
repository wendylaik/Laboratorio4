import { useRouter } from 'expo-router';
import { collection, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { db } from '../service/firebaseConfig';

export default function ListarProductos() {

  const [productos, setProductos] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, 'product'),
      (snapshot) => {

        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProductos(lista);
      }
    );

    return unsubscribe;
  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Productos Registrados
      </Text>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <TouchableOpacity
            onPress={() =>
            router.push({
                pathname: '/product/[id]',
                params: { id: item.id },
            } as any)
            }
          >

            <View style={styles.card}>

              <Text>
                Nombre: {item.nombre}
              </Text>

              <Text>
                Código: {item.codigo}
              </Text>

              <Text>
                Cantidad: {item.cantidad}
              </Text>

              <Text>
                Fecha de caducidad: {item.fechaCaducidad}
              </Text>

              <Text style={styles.editText}>
                Tocar para editar o eliminar
              </Text>

            </View>

          </TouchableOpacity>

        )}
      />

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

  card: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  editText: {
    marginTop: 10,
    color: '#9b1c1c',
    fontWeight: 'bold',
  },
});