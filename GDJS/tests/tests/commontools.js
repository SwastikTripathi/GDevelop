// @ts-check
describe('gdjs.evtTools.common', () => {
  const common = gdjs.evtTools.common;

  describe('floorTo, ceilTo and roundTo', () => {
    it('round decimal values to the given decimal place', () => {
      // 0.29 * 100 is 28.999999999999996, and 1.1 * 100 is 110.00000000000001.
      expect(common.floorTo(0.29, 2)).to.be(0.29);
      expect(common.floorTo(1.15, 2)).to.be(1.15);
      expect(common.floorTo(4.35, 2)).to.be(4.35);
      expect(common.ceilTo(1.1, 2)).to.be(1.1);
      expect(common.ceilTo(0.07, 2)).to.be(0.07);
      expect(common.ceilTo(4.35, 1)).to.be(4.4);
      // 1.005 * 100 is 100.49999999999999.
      expect(common.roundTo(1.005, 2)).to.be(1.01);
      expect(common.roundTo(2.675, 2)).to.be(2.68);
    });

    it('still round values that are not on the given decimal place', () => {
      expect(common.floorTo(1.2345, 2)).to.be(1.23);
      expect(common.ceilTo(1.2345, 2)).to.be(1.24);
      expect(common.roundTo(1.2345, 3)).to.be(1.235);
      expect(common.floorTo(-1.2345, 2)).to.be(-1.24);
      expect(common.ceilTo(-1.2345, 2)).to.be(-1.23);
      expect(common.roundTo(-1.2345, 2)).to.be(-1.23);
    });

    it('support negative decimal places, tiny and huge values', () => {
      expect(common.floorTo(1234.5, -2)).to.be(1200);
      expect(common.ceilTo(1234.5, -2)).to.be(1300);
      expect(common.roundTo(1250, -2)).to.be(1300);
      expect(common.floorTo(1.5e-7, 7)).to.be(1e-7);
      expect(common.ceilTo(1.5e-7, 7)).to.be(2e-7);
      expect(common.floorTo(1e21, 2)).to.be(1e21);
      expect(common.roundTo(123.456, 0)).to.be(123);
      expect(common.floorTo(123.456, 1.5)).to.be(123);
    });
  });

  describe('cbrt and nthroot', () => {
    it('give exact roots', () => {
      // Math.pow(64, 1 / 3) is 3.9999999999999996.
      expect(common.cbrt(64)).to.be(4);
      expect(common.cbrt(125)).to.be(5);
      expect(common.cbrt(1000)).to.be(10);
      expect(common.nthroot(64, 3)).to.be(4);
      expect(common.nthroot(1000, 3)).to.be(10);
      expect(common.nthroot(243, 5)).to.be(3);
      expect(common.nthroot(16, 4)).to.be(2);
    });

    it('give the real root of a negative value for odd roots', () => {
      expect(common.cbrt(-8)).to.be(-2);
      expect(common.cbrt(-27)).to.be(-3);
      expect(common.nthroot(-32, 5)).to.be(-2);
      expect(common.nthroot(-1000, 3)).to.be(-10);
      // There is no real even root of a negative value.
      expect(Number.isNaN(common.nthroot(-16, 4))).to.be(true);
    });

    it('keep other roots', () => {
      expect(common.cbrt(2)).to.be(Math.cbrt(2));
      expect(common.nthroot(2, 2)).to.be(Math.SQRT2);
      expect(common.nthroot(10, 0.5)).to.be(100);
      expect(common.nthroot(0, 3)).to.be(0);
    });
  });

  describe('trunc', () => {
    it('truncates values outside of the 32-bit integer range', () => {
      expect(common.trunc(1.9)).to.be(1);
      expect(common.trunc(-1.9)).to.be(-1);
      // 3e9 | 0 is -1294967296.
      expect(common.trunc(3e9 + 0.5)).to.be(3e9);
      expect(common.trunc(-3e9 - 0.5)).to.be(-3e9);
      expect(common.trunc(2 ** 40)).to.be(2 ** 40);
    });
  });
});
