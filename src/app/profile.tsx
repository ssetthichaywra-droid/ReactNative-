import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>สวัสสัก เสฏฐีชัยวรา</Text>
      <Text style={styles.subtitle}>Student ID: 68319010014</Text>
      <Text style={styles.subtitle}>Major: Information Technology</Text>
      <Text style={styles.subtitle}>Special skill: 1. Play games  2. Play cards</Text>

      <Pressable
        style={styles.button}
        onPress={() => Alert.alert('Contact', 'สวัสสัก เสฏฐีชัยวรา')}
      >
        <Text style={styles.buttonText}>Contact</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#475569',
    marginTop: 6,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginTop: 24,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});