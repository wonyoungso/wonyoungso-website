import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import store from './reducers';
import Main from './Main';
import works from './data/works';

afterEach(cleanup);

const renderAt = (path) =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <Main />
      </MemoryRouter>
    </Provider>
  );

test.each([
  ['/', /Welcome! I am an Assistant Professor/],
  ['/publications', /Research Publications/],
  ['/projects', /Data Visualization and Creative Projects/],
  ['/projects/grid', /Data Visualization and Creative Projects/],
  ['/projects/list', /Data Visualization and Creative Projects/],
])('renders %s', (path, text) => {
  renderAt(path);
  expect(screen.getByText(text)).toBeTruthy();
});

test.each(works.works.map((w) => w.permalink))('renders project /%s', (permalink) => {
  const { container } = renderAt(`/${permalink}`);
  const work = works.works.find((w) => w.permalink === permalink);
  expect(container.querySelector('h2').textContent).toBe(work.title_en);
});

test('an unknown project does not crash', () => {
  renderAt('/no-such-project');
  expect(screen.getByText('CV')).toBeTruthy();
});

test('lightbox opens, cycles and closes', () => {
  const work = works.works.find((w) => w.pictures.length > 1);
  const { container } = renderAt(`/${work.permalink}`);
  const shown = () => container.querySelector('.lightbox__img-area img')?.getAttribute('src');

  fireEvent.click(container.querySelector('.picture a'));
  expect(shown()).toBe(work.pictures[0].url.original);
  fireEvent.click(screen.getByText('→'));
  expect(shown()).toBe(work.pictures[1].url.original);
  fireEvent.click(screen.getByText('←'));
  fireEvent.keyDown(document, { keyCode: 37 });
  expect(shown()).toBe(work.pictures.at(-1).url.original);
  fireEvent.click(container.querySelector('.lightbox__close-area a'));
  expect(shown()).toBeUndefined();
});
