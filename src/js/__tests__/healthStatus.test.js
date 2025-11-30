import { healthStatus } from "../healthStatus";

test('must return healthy if health more then 50', () => {
  expect(healthStatus({ name: 'Маг', health: 90 })).toBe('healthy');
})

test('must return wounded if health between 15 and 50', () => {
  expect(healthStatus({ name: 'Маг', health: 40 })).toBe('wounded');
  expect(healthStatus({ name: 'Лучник', health: 50 })).toBe('wounded');
  expect(healthStatus({ name: 'Страж', health: 15 })).toBe('wounded');
})

test('must return critical if health < 15', () => {
  expect(healthStatus({ name: 'Маг', health: 10 })).toBe('critical');
  expect(healthStatus({ name: 'Разбойник', health: 0 })).toBe('critical');
})
