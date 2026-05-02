import { SensitiveData } from './sensitive-data';

describe('SensitiveData', () => {
  it('should create an instance', () => {
    const directive = new SensitiveData();
    expect(directive).toBeTruthy();
  });
});
