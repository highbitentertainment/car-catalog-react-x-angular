
import { Injectable } from '@angular/core';

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  type: string;
  fuel: string;
  gearbox: string;
  power: number | string;
  price: number | string | null;
  image: string;
  source?: 'api' | 'custom';
}

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private readonly apiUrl =
    'https://api.carsdataset.com/api/v1/preview/search?page=1&page_size=100';

  private readonly comparisonStorageKey = 'angularComparedCars';
  private readonly importedCarsStorageKey = 'angularImportedCars';

  private cars: Car[] = [];
  private loadingPromise: Promise<Car[]> | null = null;

  async loadCars(): Promise<Car[]> {
    if (this.cars.length > 0) {
      return this.cars;
    }

    if (this.loadingPromise) {
      return this.loadingPromise;
    }

    this.loadingPromise = this.fetchCars();

    try {
      return await this.loadingPromise;
    } finally {
      this.loadingPromise = null;
    }
  }

  private async fetchCars(): Promise<Car[]> {
    let apiCars: Car[] = [];

    try {
      const response = await fetch(this.apiUrl);

      if (!response.ok) {
        throw new Error(`Ошибка API: ${response.status}`);
      }

      const result = await response.json();
      const rawCars = result.results ?? result.data?.results;

      if (!Array.isArray(rawCars)) {
        throw new Error('API вернул данные в неизвестном формате');
      }

      apiCars = rawCars.map((car: any, index: number) => ({
        id: `${car.brand}-${car.model}-${car.year}-${index}`,
        make: car.brand ?? 'Неизвестно',
        model: car.model ?? 'Неизвестно',
        year: Number(car.year) || 0,
        type: car.segment ?? '',
        fuel: car.fuel_type ?? '',
        gearbox: car.transmission_type ?? car.transmission ?? '',
        power: car.power_hp ?? '',
        price: null,
        image: `https://carapi.trustcar.info/getImage?make=${encodeURIComponent(car.brand ?? '')}&model=${encodeURIComponent(car.model ?? '')}`,
        source: 'api'
      }));
    } catch (error) {
      console.error('Не удалось загрузить автомобили из API:', error);
    }

    const customCars = this.getImportedCars();

    this.cars = [...apiCars, ...customCars];

    return this.cars;
  }

  private normalizeCustomCars(rawCars: any[]): Car[] {
    return rawCars
      .filter(car =>
        car &&
        typeof car.id === 'string' &&
        typeof car.make === 'string' &&
        typeof car.model === 'string'
      )
      .map(car => ({
        id: car.id,
        make: car.make,
        model: car.model,
        year: Number(car.year) || 0,
        type: car.type ?? '',
        fuel: car.fuel ?? '',
        gearbox: car.gearbox ?? '',
        power: car.power ?? '',
        price: car.price ?? null,
        image: car.image ?? '',
        source: 'custom' as const
      }));
  }

  private getImportedCars(): Car[] {
    try {
      const savedCars = localStorage.getItem(
        this.importedCarsStorageKey
      );

      if (!savedCars) {
        return [];
      }

      const parsedCars: unknown = JSON.parse(savedCars);

      if (!Array.isArray(parsedCars)) {
        return [];
      }

      return this.normalizeCustomCars(parsedCars);
    } catch (error) {
      console.error('Не удалось прочитать импортированные автомобили:', error);
      return [];
    }
  }

  importCustomCars(rawCars: unknown): number {
    if (!Array.isArray(rawCars)) {
      return 0;
    }

    const importedCars = this.normalizeCustomCars(rawCars);

    localStorage.setItem(
      this.importedCarsStorageKey,
      JSON.stringify(importedCars)
    );

    this.cars = [
      ...this.cars.filter(car => car.source !== 'custom'),
      ...importedCars
    ];

    return importedCars.length;
  }

  getCars(): Car[] {
    return this.cars;
  }

  getCarById(id: string): Car | undefined {
    return this.cars.find(car => car.id === id);
  }

  getComparedCars(): Car[] {
    try {
      const savedIds: string[] = JSON.parse(
        localStorage.getItem(this.comparisonStorageKey) ?? '[]'
      );

      return savedIds
        .map(id => this.getCarById(id))
        .filter((car): car is Car => car !== undefined);
    } catch {
      return [];
    }
  }

  isCompared(id: string): boolean {
    return this.getComparedCars().some(car => car.id === id);
  }

  addToComparison(id: string): boolean {
    const car = this.getCarById(id);

    if (!car || this.isCompared(id)) {
      return false;
    }

    const comparedCars = this.getComparedCars();

    if (comparedCars.length >= 3) {
      return false;
    }

    comparedCars.push(car);

    localStorage.setItem(
      this.comparisonStorageKey,
      JSON.stringify(comparedCars.map(item => item.id))
    );

    return true;
  }

  removeFromComparison(id: string): void {
    const comparedCars = this.getComparedCars()
      .filter(car => car.id !== id);

    localStorage.setItem(
      this.comparisonStorageKey,
      JSON.stringify(comparedCars.map(car => car.id))
    );
  }

  clearComparison(): void {
    localStorage.removeItem(this.comparisonStorageKey);
  }
}
