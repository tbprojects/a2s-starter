import { Pilot } from './pilot';

describe('Pilot', () => {
  it('should create an instance', () => {
    expect(new Pilot()).toBeTruthy();
  });

  describe('id', () => {
    it('should get id from attrs', () => {
      const pilot = new Pilot({ id: '1' });

      expect(pilot.id).toEqual('1');
    });
  });

  describe('fullName', () => {
    it('should clear first name and last name when empty string provided', () => {
      const pilot = new Pilot();
      pilot.fullName = '';

      expect(pilot.attrs.firstName).toEqual('');
      expect(pilot.attrs.lastName).toEqual('');
      expect(pilot.fullName).toEqual('');
    });

    it('should set first name when single word provided', () => {
      const pilot = new Pilot();
      pilot.fullName = 'Jan';

      expect(pilot.attrs.firstName).toEqual('Jan');
      expect(pilot.attrs.lastName).toEqual('');
      expect(pilot.fullName).toEqual('Jan');
    });

    it('should set first name and last name when two words provided', () => {
      const pilot = new Pilot();
      pilot.fullName = 'Jan Kowalski';

      expect(pilot.attrs.firstName).toEqual('Jan');
      expect(pilot.attrs.lastName).toEqual('Kowalski');
      expect(pilot.fullName).toEqual('Jan Kowalski');
    });

    it('should set first name and last name when three words provided', () => {
      const pilot = new Pilot();
      pilot.fullName = 'Jan Kowalski Nowak';

      expect(pilot.attrs.firstName).toEqual('Jan');
      expect(pilot.attrs.lastName).toEqual('Kowalski Nowak');
      expect(pilot.fullName).toEqual('Jan Kowalski Nowak');
    });
  });
});
