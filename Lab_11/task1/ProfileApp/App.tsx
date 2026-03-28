import React from 'react';
import { StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { ProfileCard } from './src/components/ProfileCard';
import { ContactSection } from './src/components/ContactSection';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <ProfileCard 
          name="Shamiil" 
          role="Frontend Developer" 
          bio="Student at AlmaU, learning React Native and 3D Game Dev."
        />
        <ContactSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
});