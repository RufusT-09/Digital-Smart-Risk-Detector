import assert from 'node:assert/strict';
import { hasPdfMagicBytes, segmentPlainText } from '../server/pdfReader.ts';
import { detectHiddenCosts } from '../server/costDetector.ts';
import { detectPrivacyMap } from '../server/privacyDetector.ts';
import { verifyQuoteInDocument } from '../server/evidenceMatcher.ts';
import { SAMPLE_DOCUMENTS } from '../server/sampleDocuments.ts';

function runTests() {
  // 1. PDF validation checks
  assert.equal(hasPdfMagicBytes(Buffer.from('%PDF-1.7\n')), true, 'Valid PDF header should pass');
  assert.equal(hasPdfMagicBytes(Buffer.from('NOT_A_PDF')), false, 'Invalid PDF header should fail');
  assert.equal(hasPdfMagicBytes(Buffer.alloc(0)), false, 'Empty buffer should fail');

  // 2. Cost detector on CloudStream Pro fictional sample
  const cloudSample = SAMPLE_DOCUMENTS[0];
  const cloudSegments = segmentPlainText(cloudSample.text);
  const costReport = detectHiddenCosts(cloudSegments);

  assert.equal(costReport.hasFreeTrial, true, 'Should detect free trial');
  assert.equal(costReport.hasAutoRenewal, true, 'Should detect auto renewal');
  assert.equal(costReport.hasCancellationFee, true, 'Should detect early termination fee');
  assert.equal(costReport.hasLateFee, true, 'Should detect late fee');
  assert.equal(costReport.hasProcessingFee, true, 'Should detect processing fee');
  assert.equal(costReport.estimates.hasSufficientData, true, 'Should calculate cost estimates');
  assert.equal(costReport.estimates.estimatedMonthlyNumeric, 19.99, 'Should extract $19.99 monthly rate');
  assert.equal(costReport.estimates.estimatedYearlyNumeric, 239.88, 'Should calculate yearly rate');

  // 3. Cost detector when pricing amounts are missing
  const noPriceSegments = segmentPlainText(
    'This subscription automatically renews every month unless cancelled. Additional administrative fees may apply.'
  );
  const noPriceReport = detectHiddenCosts(noPriceSegments);
  assert.equal(noPriceReport.hasAutoRenewal, true, 'Should flag auto renewal without price');
  assert.equal(
    noPriceReport.estimates.estimatedMonthlyText,
    'Amount not specified',
    'Should not fabricate missing monthly price'
  );

  // 4. Privacy detector across all 8 categories
  const privacyReport = detectPrivacyMap(cloudSegments);
  assert.equal(privacyReport.categories.length, 8, 'Must evaluate all 8 privacy categories');
  const locationCat = privacyReport.categories.find((c) => c.id === 'location');
  const thirdPartyCat = privacyReport.categories.find((c) => c.id === 'third_party');
  assert.equal(locationCat?.status, 'mentioned', 'Should detect location mention');
  assert.equal(thirdPartyCat?.status, 'mentioned', 'Should detect third-party sharing');

  const minimalPrivacy = detectPrivacyMap(
    segmentPlainText('Thank you for purchasing this static desktop calculator license.')
  );
  assert.equal(minimalPrivacy.notFoundCount, 8, 'Absent privacy terms should be marked not_found');

  // 5. Evidence matcher verifies real clauses and rejects fabricated ones
  const realMatch = verifyQuoteInDocument(
    'Unless you cancel at least 48 hours before the free trial ends, your subscription will automatically renew into a paid monthly plan at $19.99 per month.',
    cloudSegments
  );
  assert.equal(realMatch.verified, true, 'Real verbatim clause must verify');

  const fakeMatch = verifyQuoteInDocument(
    'We reserve the absolute right to charge $999 every Tuesday for account inactivity and sell your biometric DNA to third parties.',
    cloudSegments
  );
  assert.equal(fakeMatch.verified, false, 'Fabricated clause must be rejected');

  console.log('ALL GOTCHA ANALYZER TESTS PASSED');
}

runTests();
