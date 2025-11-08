import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Loading } from '../components/common/Loading';
import { Button } from '../components/common/Button';
import { api } from '../services/api';
import type { Moto } from '../types';
import type { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'MotoDetail'>;
type RoutePropType = RouteProp<RootStackParamList, 'MotoDetail'>;

export default function MotoDetailScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { colors } = useTheme();
  const { t } = useLanguage();

  const [moto, setMoto] = useState<Moto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  loadMoto();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);


  const loadMoto = async () => {
    try {
      const data = await api.getMotoById(route.params.motoId);
      setMoto(data);
    } catch (error) {
      console.error('Erro ao carregar moto:', error);
      Alert.alert(t('error.title'), t('error.loadMoto'));
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      t('motoDetail.deleteTitle'),
      t('motoDetail.deleteMessage'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: async () => {
            try {
              await api.deleteMoto(route.params.motoId);
              navigation.goBack();
            } catch (error) {
              Alert.alert(t('error.title'), t('error.deleteMoto'));
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return <Loading fullScreen message={t('motoDetail.loading')} />;
  }

  if (!moto) {
    return null;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView>
        {moto.imageUrl && (
          <Image source={{ uri: moto.imageUrl }} style={styles.image} resizeMode="cover" />
        )}

        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={[styles.brand, { color: colors.textSecondary }]}>
                {moto.brand}
              </Text>
              <Text style={[styles.model, { color: colors.text }]}>
                {moto.model}
              </Text>
            </View>
            <Text style={[styles.price, { color: colors.success }]}>
              R$ {moto.price.toLocaleString('pt-BR')}
            </Text>
          </View>

          <View style={styles.infoGrid}>
            <InfoItem
              icon="calendar-outline"
              label={t('motoDetail.year')}
              value={moto.year.toString()}
            />
            <InfoItem
              icon="speedometer-outline"
              label={t('motoDetail.mileage')}
              value={`${moto.mileage} km`}
            />
            <InfoItem
              icon="color-palette-outline"
              label={t('motoDetail.color')}
              value={moto.color}
            />
            <InfoItem
              icon="shield-checkmark-outline"
              label={t('motoDetail.status')}
              value={moto.status === 'available' ? t('common.available') : t('common.unavailable')}
            />
          </View>

          {moto.description && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {t('motoDetail.description')}
              </Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                {moto.description}
              </Text>
            </View>
          )}

          <View style={styles.actions}>
            <Button
              title={t('common.edit')}
              onPress={() => navigation.navigate('RegisterMoto', { motoId: moto.id })}
              variant="outline"
              style={styles.actionButton}
            />
            <Button
              title={t('common.delete')}
              onPress={handleDelete}
              variant="danger"
              style={styles.actionButton}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoItem({ icon, label, value }: { icon: string; label: string; value: string }) {
  const { colors } = useTheme();

  return (
    <View style={styles.infoItem}>
      <Ionicons name={icon as any} size={24} color={colors.primary} />
      <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  brand: {
    fontSize: 16,
    marginBottom: 4,
  },
  model: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 24,
  },
  infoItem: {
    width: '47%',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoLabel: {
    fontSize: 12,
    marginTop: 8,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
});