import { assertEq } from '../test-helpers';
import { moment } from '../chain';
import { azLocale } from '../../i18n/az';

describe('locale: az', () => {
  beforeAll(() => {
    moment.locale('az', azLocale);
  });

  afterAll(() => {
    moment.locale('en');
  });

  it('format', function () {
    const dt = moment(new Date(2010, 1, 14, 15, 25, 50, 125));

    assertEq(dt.format('LLLL'), 'Bazar, 14 fevral 2010 15:25', 'LLLL');
    assertEq(dt.format('L LTS'), '14.02.2010 15:25:50', 'L LTS');
    assertEq(dt.format('ddd dd MMM a'), 'Baz Bz fev gündüz', 'short names');
  });

  it('format ordinal', function () {
    assertEq(moment([2011, 0, 1]).format('Do'), '1-inci', '1st');
    assertEq(moment([2011, 0, 3]).format('Do'), '3-üncü', '3rd');
    assertEq(moment([2011, 0, 6]).format('Do'), '6-ncı', '6th');
    assertEq(moment([2011, 0, 10]).format('Do'), '10-uncu', '10th');
    assertEq(moment([2011, 0, 20]).format('Do'), '20-nci', '20th');
    assertEq(moment([2011, 1, 9]).format('DDDo'), '40-ıncı', '40th day of the year');
    assertEq(moment([2011, 8, 28]).format('wo'), '40-ıncı', '40th week');
  });

  it('relative time', function () {
    assertEq(moment(30000).from(0), 'bir neçə saniyə sonra', 'future');
    assertEq(moment(0).from(30000), 'bir neçə saniyə əvvəl', 'past');
    assertEq(moment([2007, 1, 28]).from(moment([2007, 1, 28]).add({ d: 5 }), true), '5 gün', '5 days');
  });
});
