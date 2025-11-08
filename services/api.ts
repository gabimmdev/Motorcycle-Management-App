import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Moto } from '../types';

const STORAGE_KEY = '@moto_patio:motos';

// Mock data inicial
const MOCK_MOTOS: Moto[] = [
  {
    id: '1',
    brand: 'Honda',
    model: 'CB 500F',
    year: 2023,
    mileage: 5000,
    color: 'Vermelha',
    price: 35000,
    status: 'available',
    description: 'Moto em excelente estado de conservação',
    imageUrl: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800',
  },
  {
    id: '2',
    brand: 'Honda',
    model: 'XRE 300',
    year: 2022,
    mileage: 12000,
    color: 'Preta',
    price: 22000,
    status: 'available',
    description: 'Revisão em dia',
    imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
  },
  {
    id: '3',
    brand: 'Kawasaki',
    model: 'Ninja 400',
    year: 2023,
    mileage: 3000,
    color: 'Verde',
    price: 42000,
    status: 'unavailable',
    description: 'Em manutenção',
    imageUrl: 'https://images.unsplash.com/photo-1568772684230-c4d36490d6f0?w=800',
  },
];

// Simula delay de rede
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  async getMotos(): Promise<Moto[]> {
    await delay(800);
    try {
      const storedMotos = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedMotos) {
        return JSON.parse(storedMotos);
      }
      // Inicializa com dados mock
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_MOTOS));
      return MOCK_MOTOS;
    } catch (error) {
      console.error('Erro ao carregar motos:', error);
      return [];
    }
  },

  async getMotoById(id: string): Promise<Moto | null> {
    await delay(500);
    try {
      const motos = await this.getMotos();
      return motos.find(moto => moto.id === id) || null;
    } catch (error) {
      console.error('Erro ao carregar moto:', error);
      return null;
    }
  },

  async createMoto(moto: Omit<Moto, 'id'>): Promise<Moto> {
    await delay(800);
    try {
      const motos = await this.getMotos();
      const newMoto: Moto = {
        ...moto,
        id: Date.now().toString(),
      };
      const updatedMotos = [...motos, newMoto];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMotos));
      return newMoto;
    } catch (error) {
      console.error('Erro ao criar moto:', error);
      throw error;
    }
  },

  async updateMoto(id: string, moto: Moto): Promise<Moto> {
    await delay(800);
    try {
      const motos = await this.getMotos();
      const index = motos.findIndex(m => m.id === id);
      if (index === -1) throw new Error('Moto não encontrada');
      
      const updatedMoto = { ...motos[index], ...moto, id };
      motos[index] = updatedMoto;
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(motos));
      return updatedMoto;
    } catch (error) {
      console.error('Erro ao atualizar moto:', error);
      throw error;
    }
  },

  async deleteMoto(id: string): Promise<void> {
    await delay(500);
    try {
      const motos = await this.getMotos();
      const filteredMotos = motos.filter(m => m.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredMotos));
    } catch (error) {
      console.error('Erro ao deletar moto:', error);
      throw error;
    }
  },
};
