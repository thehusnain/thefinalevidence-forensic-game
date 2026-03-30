import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import LevelCard from '../components/LevelCard';
import { getLevels } from '../database/db';

export default function HomeScreen({ navigation }) {
  const [levels, setLevels] = useState([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      loadLevels();
    }
  }, [isFocused]);

  const loadLevels = async () => {
    const data = await getLevels();
    setLevels(data);
  };

  const handleLevelPress = (level) => {
    navigation.navigate(`Level${level.id}`, { levelId: level.id });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CASE FILES</Text>
      <FlatList
        data={levels}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <LevelCard level={item} onPress={() => handleLevelPress(item)} />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    padding: 20,
    paddingTop: 50,
  },
  header: {
    fontSize: 30,
    color: '#00FFFF',
    fontFamily: 'monospace',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#00FFFF',
    textShadowRadius: 10,
  },
  row: {
    justifyContent: 'space-between',
  },
});
