import { useState } from "react";

interface LoanCalculatorProps {
  basePrice: number;
}

export const LoanCalculator: React.FC<LoanCalculatorProps> = ({ basePrice }) => {
  const [downPayment, setDownPayment] = useState(25);
  const [loanTerm, setLoanTerm] = useState(48);
  const [interestRate, setInterestRate] = useState(4.5);

  const principal = basePrice - (basePrice * downPayment) / 100;
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = loanTerm;
  
  const monthlyPayment =
    monthlyRate === 0
      ? principal / numPayments
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);

  const totalPayment = monthlyPayment * numPayments;
  const totalInterest = totalPayment - principal;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/80 p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Loan Calculator</h3>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        Customize your financing to estimate monthly payments.
      </p>

      <div className="space-y-3">
        <div>
          <label className="flex justify-between text-[11px] font-medium text-slate-500">
            <span>Down Payment</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">{downPayment}%</span>
          </label>
          <input
            type="range"
            min="0"
            max="50"
            step="5"
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-700"
          />
        </div>

        <div>
          <label className="flex justify-between text-[11px] font-medium text-slate-500">
            <span>Loan Term</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">{loanTerm} months</span>
          </label>
          <input
            type="range"
            min="12"
            max="84"
            step="12"
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-700"
          />
        </div>

        <div>
          <label className="flex justify-between text-[11px] font-medium text-slate-500">
            <span>Interest Rate</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">{interestRate.toFixed(1)}%</span>
          </label>
          <input
            type="range"
            min="1"
            max="12"
            step="0.5"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-700"
          />
        </div>
      </div>

      <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="flex justify-between text-[11px]">
          <span className="text-slate-500">Down payment</span>
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            ${((basePrice * downPayment) / 100).toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-slate-500">Amount financed</span>
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            ${principal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-slate-500">Total interest</span>
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            ${totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-2 dark:border-slate-800">
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">Monthly Payment</span>
          <span className="text-lg font-bold text-sky-500">
            ${monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </div>
      </div>

      <p className="text-[10px] text-slate-400">
        *Estimate only. Actual rates and terms subject to credit approval. Excludes taxes, fees and insurance.
      </p>
    </div>
  );
};
