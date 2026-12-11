const { credit, debit, total, writeBalance } = require('./index');

beforeEach(() => writeBalance(1000));

test('total returns current balance', () => { expect(total()).toBe(1000); });
test('credit adds to balance', () => { expect(credit(100)).toBe(1100); });
test('credit rejects zero', () => { expect(credit(0)).toBe(1000); });
test('debit subtracts from balance', () => { expect(debit(200)).toBe(800); });
test('debit rejects zero', () => { expect(debit(0)).toBe(1000); });
test('debit rejects insufficient funds', () => { expect(debit(2000)).toBe(1000); });
