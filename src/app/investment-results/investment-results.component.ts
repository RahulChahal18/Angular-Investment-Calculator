import { Component, inject, Input } from '@angular/core';
import type { AnnualData } from '../annual-data.model';
import { CommonModule } from '@angular/common';
import { InvestmentService } from './investment.service';
@Component({
  selector: 'app-investment-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css'
})
export class InvestmentResultsComponent {
  // Method 1: Using @Input to receive data from parent component
  // @Input({required: true}) results !: AnnualData[];

  // Method 2: Using Service to get data
  investmentService = inject(InvestmentService);

  get results() : AnnualData[] {
    return this.investmentService.getResultsData;
  }
}
