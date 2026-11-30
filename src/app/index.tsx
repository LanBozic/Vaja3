import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

export interface Obveznost {
  id: string;
  naslov: string;
  tip: 'Ocena' | 'Sportni dan';
  datum: string;
}

export default function App() {
  const [aktivniZavihek, setAktivniZavihek] = useState<'domaca' | 'dodajanje'>('domaca');
  const [obveznosti, setObveznosti] = useState<Obveznost[]>([]);

  const [naslov, setNaslov] = useState('');
  const [tip, setTip] = useState<'Ocena' | 'Sportni dan'>('Ocena');
  const [datum, setDatum] = useState('');

  const dodajObveznost = () => {
    if (!naslov.trim() || !datum.trim()) {
      alert('Prosim vnesi naslov in datum!');
      return;
    }

    if (isNaN(new Date(datum.trim()).getTime())) {
      alert('Prosim vnesi veljaven datum (YYYY-MM-DD)!');
      return;
    }

    const nova: Obveznost = {
      id: Date.now().toString(),
      naslov: naslov.trim(),
      tip,
      datum: datum.trim(),
    };

    setObveznosti([...obveznosti, nova]);
    setNaslov('');
    setDatum('');
  };

  const jeVNaslednjemTednu = (datumStr: string) => {
    const danes = new Date();
    danes.setHours(0, 0, 0, 0);
    const ciljniDatum = new Date(datumStr);
    const cez7Dni = new Date();
    cez7Dni.setDate(danes.getDate() + 7);

    return ciljniDatum >= danes && ciljniDatum <= cez7Dni;
  };

  const prihodnjeOcene = obveznosti.filter(
    (o) => o.tip === 'Ocena' && jeVNaslednjemTednu(o.datum)
  );
  const sportniDnevi = obveznosti.filter((o) => o.tip === 'Sportni dan');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.vsebina}>
        {aktivniZavihek === 'domaca' ? (
          <View>
            <Text style={styles.glavniNaslov}>Pregled Šolskih Obveznosti</Text>

            <View style={styles.kartica}>
              <Text style={styles.naslovKartice}>Prihodnje ocene v naslednjem tednu</Text>
              {prihodnjeOcene.length === 0 ? (
                <Text style={styles.praznoBesedilo}>Ni napovedanih ocen.</Text>
              ) : (
                prihodnjeOcene.map((item) => (
                  <Text key={item.id} style={styles.postavka}>
                    • {item.naslov} ({item.datum})
                  </Text>
                ))
              )}
            </View>

            <View style={styles.kartica}>
              <Text style={styles.naslovKartice}>Športni dnevi</Text>
              {sportniDnevi.length === 0 ? (
                <Text style={styles.praznoBesedilo}>Ni napovedanih športnih dni.</Text>
              ) : (
                sportniDnevi.map((item) => (
                  <Text key={item.id} style={styles.postavka}>
                    • {item.naslov} ({item.datum})
                  </Text>
                ))
              )}
            </View>
          </View>
        ) : (
          <View>
            <Text style={styles.glavniNaslov}>Dodajanje Obveznosti</Text>

            <View style={styles.kartica}>
              <TextInput
                style={styles.vnosnoPolje}
                placeholder="Naslov"
                value={naslov}
                onChangeText={setNaslov}
              />

              <View style={styles.vrsticaGumbov}>
                <TouchableOpacity
                  style={[styles.gumbTip, tip === 'Ocena' && styles.gumbTipAktiven]}
                  onPress={() => setTip('Ocena')}
                >
                  <Text style={[styles.besediloTip, tip === 'Ocena' && styles.besediloTipAktivno]}>
                    Ocena
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.gumbTip, tip === 'Sportni dan' && styles.gumbTipAktiven]}
                  onPress={() => setTip('Sportni dan')}
                >
                  <Text
                    style={[
                      styles.besediloTip,
                      tip === 'Sportni dan' && styles.besediloTipAktivno,
                    ]}
                  >
                    Sportni dan
                  </Text>
                </TouchableOpacity>
              </View>

              <TextInput
                style={styles.vnosnoPolje}
                placeholder="Datum (YYYY-MM-DD)"
                value={datum}
                onChangeText={setDatum}
              />

              <TouchableOpacity style={styles.gumbDodaj} onPress={dodajObveznost}>
                <Text style={styles.besediloDodaj}>Dodaj</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.kartica}>
              <Text style={styles.naslovKartice}>Vse aktivnosti</Text>
              {obveznosti.length === 0 ? (
                <Text style={styles.praznoBesedilo}>Ni dodanih aktivnosti.</Text>
              ) : (
                obveznosti.map((item) => (
                  <Text key={item.id} style={styles.postavka}>
                    • [{item.tip}] {item.naslov} – {item.datum}
                  </Text>
                ))
              )}
            </View>
          </View>
        )}
      </ScrollView>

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
    padding: 16,
    paddingBottom: 80,
  },
  glavniNaslov: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginVertical: 16,
  },
  kartica: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  naslovKartice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  praznoBesedilo: {
    fontStyle: 'italic',
    color: '#94A3B8',
    fontSize: 13,
  },
  postavka: {
    fontSize: 14,
    color: '#334155',
    marginTop: 4,
  },
  vnosnoPolje: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    fontSize: 14,
    backgroundColor: '#FFFFFF',
  },
  vrsticaGumbov: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  gumbTip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#2196F3',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  gumbTipAktiven: {
    backgroundColor: '#2196F3',
  },
  besediloTip: {
    color: '#2196F3',
    fontWeight: 'bold',
    fontSize: 13,
  },
  besediloTipAktivno: {
    color: '#FFFFFF',
  },
  gumbDodaj: {
    backgroundColor: '#22C55E',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  besediloDodaj: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  spodnjiMeni: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 50,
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