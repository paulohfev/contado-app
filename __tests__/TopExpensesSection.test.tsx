import { render, screen, within } from '@testing-library/react'

import TopExpensesSection from '@/app/dashboard/components/TopExpensesSection/TopExpensesSection'
import { expensesByCategory } from '@/app/dashboard/data'
import AppTheme from '@/app/theme/AppTheme'

// jsdom can't lay out charts, and the chart library fails to load under Jest.
jest.mock('@/app/components/ui/DonutChart/DonutChart', () => () => null)

// Placeholder test: confirms the "Top expenses" section renders.
test('shows the Top expenses section', () => {
  render(<TopExpensesSection categories={expensesByCategory} />, { wrapper: AppTheme })

  const section = screen.getByRole('region', { name: 'Top expenses' })

  expect(within(section).getByText('Top expenses')).toBeInTheDocument()
})
