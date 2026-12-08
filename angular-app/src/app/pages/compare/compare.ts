
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Car, CarService } from '../../services/car.service';
import { ComparisonTable } from '../../components/comparison-table/comparison-table';

@Component({
  selector: 'app-compare',
  standalone: true,
  imports: [FormsModule, ComparisonTable],
  templateUrl: './compare.html',
  styleUrl: './compare.css'
})
export class Compare implements OnInit {
  cars: Car[] = [];
  comparedCars: Car[] = [];

  searchQuery = '';
  selectedCarId = '';

  loading = true;
  error = '';
  message = '';

  constructor(
    private carService: CarService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    await this.loadCars();

    this.route.queryParamMap.subscribe(params => {
      const importedData = params.get('importCars');
      const carId = params.get('add');

      if (importedData !== null) {
        this.importCarsFromReact(importedData);
      }

      if (carId) {
        this.addCarById(carId);
      }
    });
  }

  async loadCars(): Promise<void> {
    this.loading = true;
    this.error = '';

    try {
      this.cars = await this.carService.loadCars();
      this.updateComparedCars();
    } catch (error) {
      this.error = error instanceof Error
        ? error.message
        : 'Не удалось загрузить автомобили';
    } finally {
      this.loading = false;
    }
  }

  private importCarsFromReact(data: string): void {
    try {
      const importedCars: unknown = JSON.parse(data);

      const count = this.carService.importCustomCars(importedCars);

      this.cars = this.carService.getCars();
      this.updateComparedCars();

      this.message = count > 0
        ? `Импортировано автомобилей: ${count}`
        : 'В React нет пользовательских автомобилей для импорта';
    } catch (error) {
      console.error('Ошибка импорта автомобилей:', error);
      this.message = 'Не удалось импортировать автомобили';
    }

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        importCars: null
      },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  get filteredCars(): Car[] {
    const query = this.searchQuery.trim().toLowerCase();

    if (!query) {
      return this.cars;
    }

    return this.cars.filter(car =>
      `${car.make} ${car.model} ${car.year}`
        .toLowerCase()
        .includes(query)
    );
  }

  addSelectedCar(): void {
    if (!this.selectedCarId) {
      this.message = 'Выберите автомобиль';
      return;
    }

    this.addCarById(this.selectedCarId);
  }

  addCarById(id: string): void {
    const car = this.cars.find(item => item.id === id);

    if (!car) {
      this.message = 'Автомобиль не найден';
      return;
    }

    if (this.carService.isCompared(id)) {
      this.message = 'Этот автомобиль уже добавлен';
      return;
    }

    if (this.comparedCars.length >= 3) {
      this.message = 'Можно сравнить не более 3 автомобилей';
      return;
    }

    const added = this.carService.addToComparison(id);

    if (!added) {
      this.message = 'Не удалось добавить автомобиль';
      return;
    }

    this.updateComparedCars();
    this.selectedCarId = '';
    this.message = 'Автомобиль добавлен';
  }

  removeCar(id: string): void {
    this.carService.removeFromComparison(id);

    this.updateComparedCars();
    this.message = 'Автомобиль удалён';
  }

  clearComparison(): void {
    this.carService.clearComparison();

    this.updateComparedCars();
    this.message = 'Список сравнения очищен';
  }

  private updateComparedCars(): void {
    this.comparedCars = this.carService.getComparedCars();
  }
}
