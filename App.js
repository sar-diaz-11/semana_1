import { ScrollView, View, Text, Image, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.headerText}>Mi Perfil</Text>
        </View>

        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: 'https://photos.fife.usercontent.google.com/pw/AP1GczNF-LqrmUrHIx4cOH8FNeie_v107-fMQHzr7Y_T-qdsLKrp8dUpm6x8GQ=w510-h906-s-no-gm?authuser=0' }}
            style={styles.avatar}
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.nombre}>Sara Valentina Diaz Rojas</Text>
          <Text style={styles.profesion}>Estudiante</Text>
        </View>

        {/* Card de información de contacto */}
        <View style={styles.contactCard}>
          {/* Email */}
          <View style={styles.contactItem}>
            <View style={styles.contactInfo}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>saravalentinadiazrojas@gmail.com</Text>
            </View>
          </View>

          {/* Línea divisora */}
          <View style={styles.divider} />

          {/* Teléfono */}
          <View style={styles.contactItem}>
            <View style={styles.contactInfo}>
              <Text style={styles.label}>Teléfono</Text>
              <Text style={styles.value}>3134879680</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Ubicación */}
          <View style={styles.contactItem}>
            <View style={styles.contactInfo}>
              <Text style={styles.label}>Ubicación</Text>
              <Text style={styles.value}>Bogota D.C.</Text>
            </View>
          </View>
        </View>

        {/* Sección "Sobre Mí" */}
        <View style={styles.sobreMiContainer}>
          <Text style={styles.sobreMiTitulo}>Sobre Mí</Text>
          <View style={styles.sobreMiCard}>
            <Text style={styles.sobreMiTexto}>
              Soy una estudiante apasionada por el aprendizaje y el desarrollo personal. Me encanta explorar nuevas tecnologías y adquirir habilidades que me permitan crecer tanto académica como profesionalmente. En mi tiempo libre, disfruto de la lectura, el arte y pasar tiempo con mis amigos y familiares.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#2563eb',
    height: 160,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  headerText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: -64,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: 'white',
  },
  infoContainer: {
    alignItems: 'center',
    marginTop: 16,
    paddingHorizontal: 20,
  },
  nombre: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
  },
  profesion: {
    fontSize: 18,
    color: '#6b7280',
    marginTop: 4,
  },
  contactCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 28,
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    color: '#6b7280',
  },
  value: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 16,
  },
  sobreMiContainer: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 40, 
  },
  sobreMiTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  sobreMiCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sobreMiTexto: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 24,
  },
})