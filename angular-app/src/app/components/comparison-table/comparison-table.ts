
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Car } from '../../services/car.service';

@Component({
  selector: 'app-comparison-table',
  standalone: true,
  templateUrl: './comparison-table.html',
  styleUrl: './comparison-table.css'
})
export class ComparisonTable {
  @Input() cars: Car[] = [];

  @Output() removeCar = new EventEmitter<string>();

  getValue(value: string | number | null | undefined): string {
    if (value === null || value === undefined || value === '') {
      return 'Не указано';
    }

    return String(value);
  }

  getPrice(car: Car): string {
    if (car.price === null) {
      return 'Не указана';
    }

    return `${car.price.toLocaleString('ru-RU')} ₽`;
  }
}
