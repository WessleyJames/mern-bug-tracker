import { render, screen } from '@testing-library/react';
import BugList from '../components/BugList';

test('renders no bugs message', () => {
  render(<BugList bugs={[]} />);
  expect(screen.getByText(/no bugs found/i)).toBeInTheDocument();
});
