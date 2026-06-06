import { ScrollView, View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

const recetas = [
  {
    nombre: 'Encebollado',
    imagen: 'https://www.cocina-ecuatoriana.com/base/stock/Recipe/encebollado-manaba/encebollado-manaba_web.jpg.webp',
    ruta: '/encebollado',
  },
  {
    nombre: 'Lasaña',
    imagen: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=640',
    ruta: '/lasana',
  },
  {
    nombre: 'Arroz con Pollo',
    imagen: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=640',
    ruta: '/arroz',
  },
];

export default function Inicio() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenido}
      bounces={true}
      overScrollMode="always"
    >
      <Text style={styles.titulo}>RECETAS DE COCINA</Text>

      {recetas.map((receta, index) => (
        <View key={index} style={styles.tarjeta}>
          <Image source={{ uri: receta.imagen }} style={styles.imagen} />
          <Text style={styles.nombreReceta}>{receta.nombre}</Text>
          <Pressable
            style={styles.boton}
            onPress={() => router.push(receta.ruta as any)}
          >
            <Text style={styles.botonTexto}>Ver Receta</Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  contenido: {
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 100,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#B5451B',
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: 2,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0D9C8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  imagen: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  nombreReceta: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D2D2D',
    textAlign: 'center',
    marginVertical: 12,
  },
  boton: {
    backgroundColor: '#B5451B',
    marginHorizontal: 20,
    marginBottom: 16,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
