import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import type { InvestmentInput } from '../investment-input.model';
import { InvestmentService } from '../investment-results/investment.service';
@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  // Method 1: Using EventEmitter to send data to parent component
  // @Output() calculate = new EventEmitter<InvestmentInput>();

  // Method 2: Using Service to share data (No need to emit event)
  // No need to emit event, just call the service method directly
  investmentService = inject(InvestmentService);

  enteredIntialInvestment = '1000';
  enteredAnnualInvestment = '100';
  enteredExpectedReturn = '5'
  enteredDuration = '5';
  onCalculate(){
    let userData: InvestmentInput = {
      initialInvestment: +this.enteredIntialInvestment,
      annualInvestment: +this.enteredAnnualInvestment,
      expectedReturn: +this.enteredExpectedReturn,
      duration: +this.enteredDuration
    };

    // Method 1: Using EventEmitter to send data to parent component
    // this.calculate.emit(userData);

    // Method 2: Using Service to share data (No need to emit event)
    this.investmentService.onCalculateInvestmentResults(userData);
  }
}
