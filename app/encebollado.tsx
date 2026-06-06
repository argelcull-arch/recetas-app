import { ScrollView, View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Encebollado() {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: 'https://www.cocina-ecuatoriana.com/base/stock/Recipe/encebollado-manaba/encebollado-manaba_web.jpg.webp' }}
        style={styles.imagenGrande}
      />

      <View style={styles.contenido}>
        <Text style={styles.titulo}>ENCEBOLLADO</Text>

        <Text style={styles.seccion}>INGREDIENTES</Text>
        {['Atún fresco', 'Yuca', 'Cebolla paiteña', 'Tomate', 'Cilantro', 'Comino', 'Sal y pimienta'].map((item, i) => (
          <Text key={i} style={styles.ingrediente}>• {item}</Text>
        ))}

        <Text style={styles.seccion}>PREPARACIÓN</Text>
        {[
          'Cocinar la yuca en agua con sal hasta que esté suave.',
          'Preparar el refrito con cebolla, tomate y cilantro.',
          'Agregar el atún al refrito y cocinar por 10 minutos.',
          'Incorporar la yuca y mezclar bien.',
          'Servir caliente con cebolla curtida encima.',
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
