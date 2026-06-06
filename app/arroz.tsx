import { ScrollView, View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Arroz() {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=640' }}
        style={styles.imagenGrande}
      />

      <View style={styles.contenido}>
        <Text style={styles.titulo}>ARROZ CON POLLO</Text>

        <Text style={styles.seccion}>INGREDIENTES</Text>
        {['Pollo en presas', 'Arroz', 'Arveja', 'Zanahoria', 'Cebolla', 'Pimiento', 'Ajo', 'Comino y achiote', 'Caldo de pollo'].map((item, i) => (
          <Text key={i} style={styles.ingrediente}>• {item}</Text>
        ))}

        <Text style={styles.seccion}>PREPARACIÓN</Text>
        {[
          'Sazonar el pollo con ajo, comino, sal y pimienta.',
          'Dorar el pollo en aceite caliente por ambos lados.',
          'Preparar el refrito con cebolla, pimiento y achiote.',
          'Agregar el arroz y mezclar con el refrito.',
          'Añadir el caldo de pollo caliente y las verduras.',
          'Cocinar a fuego bajo tapado hasta que el arroz esté listo.',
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
