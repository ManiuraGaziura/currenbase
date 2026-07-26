import '@testing-library/jest-dom/extend-expect';
import { cleanup, render, screen } from '@testing-library/react';
import ResultBox from './ResultBox';

describe('Component ResultBox', () => {
  it('should render without crashing', () => {
    render(<ResultBox from="PLN" to="USD" amount={100} />);
  });

  it('should render proper info about conversion when PLN -> USD', () => {
    const testCases = [
      { amount: 100, expected: 'PLN 100.00 = $28.57' },
      { amount: 20, expected: 'PLN 20.00 = $5.71' },
      { amount: 200, expected: 'PLN 200.00 = $57.14' },
      { amount: 345, expected: 'PLN 345.00 = $98.57' },
    ];

    for (const testObj of testCases) {
      render(<ResultBox from="PLN" to="USD" amount={testObj.amount} />);

      const output = screen.getByTestId('output');
      expect(output).toHaveTextContent(testObj.expected);

      cleanup();
    }
  });

  it('should render proper info about conversion when USD -> PLN', () => {
    const testCases = [
      { amount: 100, expected: '$100.00 = PLN 350.00' },
      { amount: 20, expected: '$20.00 = PLN 70.00' },
      { amount: 200, expected: '$200.00 = PLN 700.00' },
      { amount: 345, expected: '$345.00 = PLN 1,207.50' },
    ];

    for (const testObj of testCases) {
      render(<ResultBox from="USD" to="PLN" amount={testObj.amount} />);

      const output = screen.getByTestId('output');
      expect(output).toHaveTextContent(testObj.expected);

      cleanup();
    }
  });

  it('should render the same value when currencies are the same', () => {
    const testCases = [
      { amount: 123, from: 'PLN', to: 'PLN', expected: 'PLN 123.00 = PLN 123.00' },
      { amount: 123, from: 'USD', to: 'USD', expected: '$123.00 = $123.00' },
    ];

    for (const testObj of testCases) {
      render(
        <ResultBox
          from={testObj.from}
          to={testObj.to}
          amount={testObj.amount}
        />
      );

      const output = screen.getByTestId('output');
      expect(output).toHaveTextContent(testObj.expected);

      cleanup();
    }
  });

  it('should render "Wrong value..." when amount is lower than zero', () => {
    render(<ResultBox from="PLN" to="USD" amount={-100} />);

    const output = screen.getByTestId('output');
    expect(output).toHaveTextContent('Wrong value...');
  });
});
