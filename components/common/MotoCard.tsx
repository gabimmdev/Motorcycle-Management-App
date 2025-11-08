import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { Card } from '../common/Card';
import type { Moto } from '../../types';

interface MotoCardProps {
  moto: Moto;
  onPress: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
}

export function MotoCard({ moto, onPress, onDelete, onEdit }: MotoCardProps) {
  const { colors } = useTheme();

  return (
    <Card style={styles.card}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {moto.imageUrl && (
          <Image
            source={{ uri: moto.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        )}
        
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text style={[styles.brand, { color: colors.text }]}>{moto.brand}</Text>
              <Text style={[styles.model, { color: colors.primary }]}>{moto.model}</Text>
            </View>
            
            <View style={styles.actions}>
              {onEdit && (
                <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
                  <Ionicons name="create-outline" size={20} color={colors.primary} />
                </TouchableOpacity>
              )}
              {onDelete && (
                <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
                  <Ionicons name="trash-outline" size={20} color={colors.error} />
                </TouchableOpacity>
              )}
            </View>
          </View>
          
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
              <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                {moto.year}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Ionicons name="speedometer-outline" size={16} color={colors.textSecondary} />
              <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                {moto.mileage} km
              </Text>
            </View>
          </View>
          
          <View style={styles.footer}>
            <Text style={[styles.price, { color: colors.success }]}>
              R$ {moto.price.toLocaleString('pt-BR')}
            </Text>
            
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: moto.status === 'available' ? colors.success : colors.textSecondary },
              ]}
            >
              <Text style={styles.statusText}>
                {moto.status === 'available' ? 'Disponível' : 'Indisponível'}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
  },
  brand: {
    fontSize: 14,
    marginBottom: 4,
  },
  model: {
    fontSize: 18,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
});