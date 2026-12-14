import { render, screen, cleanup } from '@testing-library/react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import App from '../App'

vi.mock('../services/api', () => ({
  getTasks: vi.fn().mockResolvedValue([]),
  addTask: vi.fn(),
  updateTask: vi.fn(),
  deleteTask: vi.fn(),
}))

afterEach(() => {
  cleanup()
})

describe('Task Manager Application', () => {
  it('renders the application successfully', async () => {
    render(<App />)

    expect(
      await screen.findByRole('textbox')
    ).toBeInTheDocument()
  })

  it('displays the add task button', async () => {
    render(<App />)

    expect(
      await screen.findByRole('button', { name: /add/i })
    ).toBeInTheDocument()
  })
})