import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Toast } from '../components/common/Toast';
import { api } from '../services/api';
import type { Moto } from '../types';
import type { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'RegisterMoto'>;
type RoutePropType = RouteProp<RootStackParamList, 'RegisterMoto'>;

export default function RegisterMotoScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { colors } = useTheme();
  const { t } = useLanguage();

  const isEdit = !!route.params?.motoId;

  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    mileage: '',
    color: '',
    price: '',
    status: 'available' as 'available' | 'unavailable',
    description: '',
    imageUrl: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'info' as any });

  useEffect(() => {
    if (isEdit) {
      loadMoto();
    }
  }, [route.params?.motoId]);

  const loadMoto = async () => {
    try {
      const moto = await api.getMotoById(route.params!.motoId!);
      setFormData({
        brand: moto.brand,
        model: moto.model,
        year: moto.year.toString(),
        mileage: moto.mileage.toString(),
        color: moto.color,
        price: moto.price.toString(),
        status: moto.status,
        description: moto.description || '',
        imageUrl: moto.imageUrl || '',
      });
    } catch (error) {
      Alert.alert(t('error.title'), t('error.loadMoto'));
      navigation.goBack();
    }
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert(t('error.title'), t('registerMoto.imagePermission'));
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled) {
      setFormData({ ...formData, imageUrl: result.assets[0].uri });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.brand.trim()) {
      newErrors.brand = t('registerMoto.errors.brandRequired');
    }

    if (!formData.model.trim()) {
      newErrors.model = t('registerMoto.errors.modelRequired');
    }

    const year = parseInt(formData.year);
    if (!formData.year || isNaN(year) || year < 1900 || year > new Date().getFullYear() + 1) {
      newErrors.year = t('registerMoto.errors.yearInvalid');
    }

    const mileage = parseInt(formData.mileage);
    if (!formData.mileage || isNaN(mileage) || mileage < 0) {
      newErrors.mileage = t('registerMoto.errors.mileageInvalid');
    }

    if (!formData.color.trim()) {
      newErrors.color = t('registerMoto.errors.colorRequired');
    }

    const price = parseFloat(formData.price);
    if (!formData.price || isNaN(price) || price <= 0) {
      newErrors.price = t('registerMoto.errors.priceInvalid');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const motoData: Omit<Moto, 'id'> = {
        brand: formData.brand,
        model: formData.model,
        year: parseInt(formData.year),
        mileage: parseInt(formData.mileage),
        color: formData.color,
        price: parseFloat(formData.price),
        status: formData.status,
        description: formData.description,
        imageUrl: formData.imageUrl,
      };

      if (isEdit) {
        await api.updateMoto(route.params!.motoId!, motoData as Moto);
        setToast({ visible: true, message: t('registerMoto.updateSuccess'), type: 'success' });
      } else {
        await api.createMoto(motoData);
        setToast({ visible: true, message: t('registerMoto.createSuccess'), type: 'success' });
      }

      setTimeout(() => navigation.goBack(), 1500);
    } catch (error) {
      setToast({
        visible: true,
        message: isEdit ? t('error.updateMoto') : t('error.createMoto'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: colors.text }]}>
            {isEdit ? t('registerMoto.editTitle') : t('registerMoto.createTitle')}
          </Text>

          {/* Imagem */}
          <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
            {formData.imageUrl ? (
              <Image source={{ uri: formData.imageUrl }} style={styles.image} />
            ) : (
              <View style={[styles.imagePlaceholder, { backgroundColor: colors.surface }]}>
                <Ionicons name="camera" size={48} color={colors.textSecondary} />
                <Text style={[styles.imagePlaceholderText, { color: colors.textSecondary }]}>
                  {t('registerMoto.addImage')}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Formulário */}
          <Input
            label={t('registerMoto.brand')}
            placeholder={t('registerMoto.brandPlaceholder')}
            value={formData.brand}
            onChangeText={(text) => {
              setFormData({ ...formData, brand: text });
              setErrors({ ...errors, brand: '' });
            }}
            error={errors.brand}
          />

          <Input
            label={t('registerMoto.model')}
            placeholder={t('registerMoto.modelPlaceholder')}
            value={formData.model}
            onChangeText={(text) => {
              setFormData({ ...formData, model: text });
              setErrors({ ...errors, model: '' });
            }}
            error={errors.model}
          />

          <View style={styles.row}>
            <Input
              label={t('registerMoto.year')}
              placeholder="2024"
              keyboardType="numeric"
              value={formData.year}
              onChangeText={(text) => {
                setFormData({ ...formData, year: text });
                setErrors({ ...errors, year: '' });
              }}
              error={errors.year}
              style={styles.halfInput}
            />

            <Input
              label={t('registerMoto.mileage')}
              placeholder="0"
              keyboardType="numeric"
              value={formData.mileage}
              onChangeText={(text) => {
                setFormData({ ...formData, mileage: text });
                setErrors({ ...errors, mileage: '' });
              }}
              error={errors.mileage}
              style={styles.halfInput}
            />
          </View>

          <View style={styles.row}>
            <Input
              label={t('registerMoto.color')}
              placeholder={t('registerMoto.colorPlaceholder')}
              value={formData.color}
              onChangeText={(text) => {
                setFormData({ ...formData, color: text });
                setErrors({ ...errors, color: '' });
              }}
              error={errors.color}
              style={styles.halfInput}
            />

            <Input
              label={t('registerMoto.price')}
              placeholder="0.00"
              keyboardType="numeric"
              value={formData.price}
              onChangeText={(text) => {
                setFormData({ ...formData, price: text });
                setErrors({ ...errors, price: '' });
              }}
              error={errors.price}
              style={styles.halfInput}
            />
          </View>

          {/* Status */}
          <View style={styles.statusContainer}>
            <Text style={[styles.label, { color: colors.text }]}>
              {t('registerMoto.status')}
            </Text>
            <View style={styles.statusButtons}>
              <TouchableOpacity
                style={[
                  styles.statusButton,
                  formData.status === 'available' && { backgroundColor: colors.success },
                  { borderColor: colors.border },
                ]}
                onPress={() => setFormData({ ...formData, status: 'available' })}
              >
                <Text
                  style={[
                    styles.statusButtonText,
                    { color: formData.status === 'available' ? '#ffffff' : colors.text },
                  ]}
                >
                  {t('common.available')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.statusButton,
                  formData.status === 'unavailable' && { backgroundColor: colors.textSecondary },
                  { borderColor: colors.border },
                ]}
                onPress={() => setFormData({ ...formData, status: 'unavailable' })}
              >
                <Text
                  style={[
                    styles.statusButtonText,
                    { color: formData.status === 'unavailable' ? '#ffffff' : colors.text },
                  ]}
                >
                  {t('common.unavailable')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Descrição */}
          <View style={styles.descriptionContainer}>
            <Text style={[styles.label, { color: colors.text }]}>
              {t('registerMoto.description')}
            </Text>
            <Input
              placeholder={t('registerMoto.descriptionPlaceholder')}
              multiline
              numberOfLines={4}
              value={formData.description}
              onChangeText={(text) => setFormData({ ...formData, description: text })}
              style={styles.textArea}
            />
          </View>

          {/* Botões */}
          <View style={styles.actions}>
            <Button
              title={t('common.cancel')}
              onPress={() => navigation.goBack()}
              variant="outline"
              style={styles.actionButton}
            />
            <Button
              title={isEdit ? t('common.save') : t('common.create')}
              onPress={handleSubmit}
              loading={loading}
              disabled={loading}
              style={styles.actionButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onHide={() => setToast({ ...toast, visible: false })}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  imageContainer: {
    marginBottom: 24,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#e5e7eb',
  },
  imagePlaceholderText: {
    marginTop: 8,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  statusContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  statusButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  statusButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  descriptionContainer: {
    marginBottom: 24,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  actionButton: {
    flex: 1,
  },
});