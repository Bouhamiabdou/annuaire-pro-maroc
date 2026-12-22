import React from 'react';
import { Alert, Linking, Text, View } from 'react-native';

const liens = [
  ['Registre du commerce (OMPIC)', 'https://www.ompic.ma/fr/services-rcc'],
  ['DirectInfo', 'https://www.directinfo.ma/'],
  ['ICE', 'https://www.ice.gov.ma/'],
];

export default function Mention() {
  return (
    <View style={{ backgroundColor: '#eff7fc', paddingHorizontal: 14, paddingVertical: 8 }}>
      <Text style={{ color: '#103952', fontWeight: '700' }}>
        Application indépendante et non officielle
      </Text>
      <Text style={{ color: '#18394a', fontSize: 13 }}>
        Nous ne représentons aucune administration ni entité gouvernementale. Vérifiez les informations des sociétés auprès des sources suivantes.
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {liens.map(([nom, url]) => (
          <Text key={url} accessibilityRole="link"
            style={{ color: '#005583', paddingRight: 14, paddingVertical: 6, textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL(url).catch(() => Alert.alert('Lien indisponible', url))}>
            {nom}
          </Text>
        ))}
      </View>
    </View>
  );
}
