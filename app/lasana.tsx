import { ScrollView, View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Lasana() {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=640' }}
        style={styles.imagenGrande}
      />

      <View style={styles.contenido}>
        <Text style={styles.titulo}>LASAÑA</Text>

        <Text style={styles.seccion}>INGREDIENTES</Text>
        {['Láminas de lasaña', 'Carne molida', 'Salsa de tomate', 'Queso mozzarella', 'Cebolla', 'Ajo', 'Bechamel', 'Sal y orégano'].map((item, i) => (
          <Text key={i} style={styles.ingrediente}>• {item}</Text>
        ))}

        <Text style={styles.seccion}>PREPARACIÓN</Text>
        {[
          'Cocinar las láminas de lasaña según las instrucciones.',
          'Sofreír la cebolla y el ajo, agregar la carne molida.',
          'Añadir la salsa de tomate y cocinar 15 minutos.',
          'Preparar la salsa bechamel aparte.',
          'Armar capas: lámina, carne, bechamel, queso.',
          'Hornear a 180°C por 30 minutos hasta gratinar.',
        ].map((paso, i) => (
          <Text key={i} style={styles.paso}>{i + 1}. {paso}</Text>
        ))}

        <Pressable style={styles.botonVolver} onPress={() => router.back()}>
          <Text style={styles.botonTexto}>← Volver</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0' },
  imagenGrande: { width: '100%', height: 250, resizeMode: 'cover' },
  contenido: { padding: 20 },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#B5451B',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 2,
  },
  seccion: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2D2D',
    marginTop: 16,
    marginBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#B5451B',
    paddingBottom: 4,
  },
  ingrediente: { fontSize: 16, color: '#444', marginBottom: 4, marginLeft: 8 },
  paso: { fontSize: 15, color: '#444', marginBottom: 8, marginLeft: 4, lineHeight: 22 },
  botonVolver: {
    backgroundColor: '#B5451B',
    marginTop: 24,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonTexto: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});
