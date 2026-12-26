import React from 'react';
import { render, fireEvent, waitForElement } from '@testing-library/react';
import App from './App';

const breweries = [
  { name: 'Test Brewery One', brewery_type: 'micro', website_url: 'http://one.example' },
  { name: 'Test Brewery Two', brewery_type: 'brewpub', website_url: 'http://two.example' },
];

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  global.fetch = jest.fn(() =>
    Promise.resolve({ json: () => Promise.resolve(breweries) })
  );
});

afterEach(() => {
  jest.restoreAllMocks();
  delete global.fetch;
});

test('fetches breweries and renders each one', async () => {
  const { getByText } = render(<App />);

  await waitForElement(() => getByText('Test Brewery One'));
  expect(getByText('Test Brewery Two')).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith(
    'https://api.openbrewerydb.org/v1/breweries'
  );
});

test('like button toggles to Liked when clicked', async () => {
  const { getByText, getAllByText } = render(<App />);

  await waitForElement(() => getByText('Test Brewery One'));
  const [firstLike] = getAllByText('Like');
  fireEvent.click(firstLike);

  expect(getByText('Liked')).toBeInTheDocument();
});
