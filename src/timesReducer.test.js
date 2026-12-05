import { updateTimes } from './timesReducer'; // adjust the path as needed

test('updateTimes returns the same state for now', () => {
  const currentState = ['5:00pm', '5:30pm'];
  const newState = updateTimes(currentState, { type: 'some-action' });
  expect(newState).toEqual(currentState);
});