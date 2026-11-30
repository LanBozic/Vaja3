import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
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
      <View style={styles.vsebina}>
        {aktivniZavihek === 'domaca' ? (
          <View>
            <Text style={styles.naslov}>Pregled Šolskih Obveznosti</Text>

            <Text style={styles.podnaslov}>Prihodnje ocene v naslednjem tednu</Text>
            {prihodnjeOcene.length === 0 ? (
              <Text>Ni napovedanih ocen.</Text>
            ) : (
              prihodnjeOcene.map((item) => (
                <Text key={item.id}>
                  • {item.naslov} ({item.datum})
                </Text>
              ))
            )}

            <Text style={styles.podnaslov}>Športni dnevi</Text>
            {sportniDnevi.length === 0 ? (
              <Text>Ni napovedanih športnih dni.</Text>
            ) : (
              sportniDnevi.map((item) => (
                <Text key={item.id}>
                  • {item.naslov} ({item.datum})
                </Text>
              ))
            )}
          </View>
        ) : (
          <View>
            <Text style={styles.naslov}>Dodajanje Obveznosti</Text>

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
                <Text style={tip === 'Ocena' ? styles.besediloAktivno : styles.besediloTip}>
                  Ocena
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.gumbTip, tip === 'Sportni dan' && styles.gumbTipAktiven]}
                onPress={() => setTip('Sportni dan')}
              >
                <Text style={tip === 'Sportni dan' ? styles.besediloAktivno : styles.besediloTip}>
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
              <Text style={styles.besediloAktivno}>Dodaj</Text>
            </TouchableOpacity>

            <Text style={styles.podnaslov}>Vse aktivnosti</Text>
            {obveznosti.length === 0 ? (
              <Text>Ni dodanih aktivnosti.</Text>
            ) : (
              obveznosti.map((item) => (
                <Text key={item.id}>
                  • [{item.tip}] {item.naslov} – {item.datum}
                </Text>
              ))
            )}
          </View>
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
    marginBottom: 16,
  },
  podnaslov: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  vnosnoPolje: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  vrsticaGumbov: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  gumbTip: {
    flex: 1,
    padding: 10,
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
  },
  besediloAktivno: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  gumbDodaj: {
    backgroundColor: '#22C55E',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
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