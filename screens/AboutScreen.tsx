import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

export default function AboutScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();

  const features = [
    { icon: 'bicycle', text: t('about.features.crud') },
    { icon: 'notifications', text: t('about.features.notifications') },
    { icon: 'language', text: t('about.features.i18n') },
    { icon: 'moon', text: t('about.features.theme') },
  ];

  const technologies = [
    'React Native',
    'TypeScript',
    'Expo',
    'React Navigation',
    'AsyncStorage',
    'Expo Notifications',
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.logoContainer, { backgroundColor: colors.primary }]}>
            <Ionicons name="bicycle" size={48} color="#ffffff" />
          </View>
          <Text style={[styles.appName, { color: colors.text }]}>
            {t('app.name')}
          </Text>
          <Text style={[styles.version, { color: colors.textSecondary }]}>
            {t('about.version')} 1.0.0
          </Text>
        </View>

        {/* Descrição */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('about.description')}
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {t('about.descriptionText')}
          </Text>
        </Card>

        {/* Funcionalidades */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('about.features.title')}
          </Text>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Ionicons name={feature.icon as any} size={20} color={colors.primary} />
              <Text style={[styles.featureText, { color: colors.textSecondary }]}>
                {feature.text}
              </Text>
            </View>
          ))}
        </Card>

        {/* Tecnologias */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('about.technologies')}
          </Text>
          <View style={styles.techContainer}>
            {technologies.map((tech, index) => (
              <View key={index} style={[styles.techBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.techText}>{tech}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Contato */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('about.contact')}
          </Text>
          <Button
            title={t('about.github')}
            onPress={() => Linking.openURL('https://github.com')}
            variant="outline"
            style={styles.contactButton}
          />
          <Button
            title={t('about.support')}
            onPress={() => Linking.openURL('mailto:support@example.com')}
            variant="outline"
          />
        </Card>

        {/* Footer */}
        <Text style={[styles.footer, { color: colors.textSecondary }]}>
          {t('about.madeWith')} ❤️
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  version: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  techBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  techText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  contactButton: {
    marginBottom: 12,
  },
  footer: {
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 24,
    fontSize: 14,
  },
});