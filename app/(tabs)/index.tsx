import { Image } from 'expo-image';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      {/*Imagen*/}
      <Image
        source={require('@/assets/images/imagef.png')}
        style={styles.topImage}
        contentFit="cover"
      />

      {/*cuadro gris*/}
      <View style={styles.card}>
        <Text style={styles.title}>Crear cuenta nueva</Text>

        <TextInput
          placeholder="Nombre completo"
          style={styles.input}
        />

        <TextInput
          placeholder="Correo electrónico"
          style={styles.input}
        />

        <TextInput
          placeholder="Contraseña"
          secureTextEntry
          style={styles.input}
        />

        <TextInput
          placeholder="Comprobar contraseña"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Registrarse</Text>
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