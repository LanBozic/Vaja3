import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';

export interface Obveznost {
  id: string;
  naslov: string;
  tip: 'Ocena' | 'Sportni dan';
  datum: string;
}

export default function App() {
  const [aktivniZavihek, setAktivniZavihek] = useState<'domaca' | 'dodajanje'>('domaca');
  const [obveznosti, setObveznosti] = useState<Obveznost[]>([]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.vsebina}>
        {aktivniZavihek === 'domaca' ? (
          <Text style={styles.naslov}>Pregled Šolskih Obveznosti</Text>
        ) : (
          <Text style={styles.naslov}>Dodajanje Obveznosti</Text>
        )}
      </View>

      <View style={styles.spodnjiMeni}>
        <TouchableOpacity style={styles.meniGumb} onPress={() => setAktivniZavihek('domaca')}>
          <Text style={[styles.meniBesedilo, aktivniZavihek === 'domaca' && styles.meniAktivno]}>
            Domača Stran
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.meniGumb} onPress={() => setAktivniZavihek('dodajanje')}>
          <Text style={[styles.meniBesedilo, aktivniZavihek === 'dodajanje' && styles.meniAktivno]}>
            Dodajanje
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F8',
  },
  vsebina: {
    flex: 1,
    padding: 16,
  },
  naslov: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  spodnjiMeni: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 14,
  },
  meniGumb: {
    flex: 1,
    alignItems: 'center',
  },
  meniBesedilo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
  },
  meniAktivno: {
    color: '#0F172A',
  },
});