
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Car, CarService } from '../../services/car.service';

@Component({
  selector: 'app-car-details',
  standalone: true,
  templateUrl: './car-details.html',
  styleUrl: './car-details.css'
})
export class CarDetails implements OnInit {
  car: Car | undefined;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private carService: CarService
  ) {}

  async ngOnInit(): Promise<void> {
    this.route.paramMap.subscribe(async params => {
      const id = params.get('id');

      if (!id) {
        this.error = 'Не указан идентификатор автомобиля';
        this.loading = false;
        return;
      }

      await this.loadCar(id);
    });
  }

  private async loadCar(id: string): Promise<void> {
    this.loading = true;
    this.error = '';
    this.car = undefined;

    try {
      await this.carService.loadCars();

      this.car = this.carService.getCarById(id);

      if (!this.car) {
        this.error = 'Автомобиль с таким ID не найден';
      }
    } catch (error) {
      this.error = error instanceof Error
        ? error.message
        : 'Ошибка загрузки автомобиля';
    } finally {
      this.loading = false;
    }
  }

  addToComparison(): void {
    if (!this.car) {
      return;
    }

    const added = this.carService.addToComparison(this.car.id);

    if (added) {
      alert('Автомобиль добавлен в сравнение');
    } else {
      alert(
        'Автомобиль уже добавлен или достигнут лимит в 3 машины'
      );
    }
  }
}
