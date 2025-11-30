import { sortHeroes } from '../sortHeroes';

test('should sort heroes by health in descending order', () => {
  const input = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
  ];

  const expected = [
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
    { name: 'мечник', health: 10 },
  ];

  expect(sortHeroes(input)).toEqual(expected);
});


test('should not mutate original array', () => {
  const original = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
  ];
  const copy = [...original];
  sortHeroes(original);
  expect(original).toEqual(copy);
});
