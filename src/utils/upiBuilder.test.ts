import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEVELOPER_UPI_CONFIG,
  PRESET_SUPPORT_AMOUNTS,
  buildUpiPaymentUri,
  parseSupportAmount,
} from './upiBuilder';

test('DEVELOPER_UPI_CONFIG contains exact developer UPI ID, name, and phone number', () => {
  assert.equal(DEVELOPER_UPI_CONFIG.upiId, 'pharmacare@nyes');
  assert.equal(DEVELOPER_UPI_CONFIG.payeeName, 'Prabhat Singh');
  assert.equal(DEVELOPER_UPI_CONFIG.phoneRaw, '9696971627');
  assert.equal(DEVELOPER_UPI_CONFIG.phoneDisplay, '+91 9696971627');
  assert.equal(DEVELOPER_UPI_CONFIG.phoneHref, 'tel:+919696971627');
  assert.ok(DEVELOPER_UPI_CONFIG.whatsappHref.includes('919696971627'));
  assert.deepEqual([...PRESET_SUPPORT_AMOUNTS], [51, 101, 251, 501]);
});

test('buildUpiPaymentUri builds clean open-amount UPI URI by default', () => {
  const uri = buildUpiPaymentUri();
  assert.equal(
    uri,
    'upi://pay?pa=pharmacare@nyes&pn=Prabhat%20Singh&cu=INR&tn=Pharma%20Care%20Developer%20Support'
  );
  assert.ok(!uri.includes('&am='));
});

test('buildUpiPaymentUri includes formatted integer or decimal amount when provided', () => {
  const integerUri = buildUpiPaymentUri({ amount: 101 });
  assert.ok(integerUri.includes('pa=pharmacare@nyes'));
  assert.ok(integerUri.includes('pn=Prabhat%20Singh'));
  assert.ok(integerUri.includes('&am=101&'));

  const decimalUri = buildUpiPaymentUri({ amount: 151.5 });
  assert.ok(decimalUri.includes('&am=151.50&'));
});

test('buildUpiPaymentUri ignores invalid or out-of-range amounts safely', () => {
  assert.ok(!buildUpiPaymentUri({ amount: 0 }).includes('&am='));
  assert.ok(!buildUpiPaymentUri({ amount: -50 }).includes('&am='));
  assert.ok(!buildUpiPaymentUri({ amount: 250000 }).includes('&am='));
  assert.ok(!buildUpiPaymentUri({ amount: Number.NaN }).includes('&am='));
});

test('parseSupportAmount validates empty, valid, malformed, and out-of-range inputs', () => {
  assert.deepEqual(parseSupportAmount(''), { amount: null, error: null });
  assert.deepEqual(parseSupportAmount('   '), { amount: null, error: null });
  assert.deepEqual(parseSupportAmount('101'), { amount: 101, error: null });
  assert.deepEqual(parseSupportAmount('251.50'), { amount: 251.5, error: null });
  assert.deepEqual(parseSupportAmount('0'), { amount: null, error: 'range' });
  assert.deepEqual(parseSupportAmount('100001'), { amount: null, error: 'range' });
  assert.deepEqual(parseSupportAmount('-10'), { amount: null, error: 'invalid' });
  assert.deepEqual(parseSupportAmount('abc'), { amount: null, error: 'invalid' });
  assert.deepEqual(parseSupportAmount('10.123'), { amount: null, error: 'invalid' });
});
