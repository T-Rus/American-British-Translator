const chai = require('chai');
const assert = chai.assert;

const Translator = require('../components/translator.js');

const translator = new Translator();

suite('Unit Tests', () => {
    suite('American to British', function () {
        let text;
        let translation;
        test('Test 1', function() {
            text = 'Mangoes are my favorite fruit.';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'Mangoes are my <span class="highlight">favourite</span> fruit.', 'Translation should be correct');
        });
        test('Test 2', function() {
            text = 'I ate yogurt for breakfast.';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'I ate <span class="highlight">yoghurt</span> for breakfast.', 'Translation should be correct')
        });
        test('Test 3', function() {
            text = "We had a party at my friend's condo.";
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'We had a party at my friend\'s <span class="highlight">flat</span>.', 'Translation should be correct')
        });
        test('Test 4', function() {
            text = 'Can you toss this in the trashcan for me?';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'Can you toss this in the <span class="highlight">bin</span> for me?', 'Translation should be correct')
        });
        test('Test 5', function() {
            text = 'The parking lot was full.';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'The <span class="highlight">car park</span> was full.', 'Translation should be correct')
        });
        test('Test 6', function() {
            text = 'Like a high tech Rube Goldberg machine.';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'Like a high tech <span class="highlight">Heath Robinson device</span>.', 'Translation should be correct')
        });
        test('Test 7', function() {
            text = 'To play hooky means to skip class or work.';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'To <span class="highlight">bunk off</span> means to skip class or work.', 'Translation should be correct')
        });
        test('Test 8', function() {
            text = 'No Mr. Bond, I expect you to die.';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'No <span class="highlight">Mr</span> Bond, I expect you to die.', 'Translation should be correct')
        });
        test('Test 9', function() {
            text = 'Dr. Grosh will see you now.';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, '<span class="highlight">Dr</span> Grosh will see you now.', 'Translation should be correct')
        });
        test('Test 10', function() {
            text = 'Lunch is at 12:15 today.';
            translation = translator.american_to_british(text);
            assert.strictEqual(translation, 'Lunch is at <span class="highlight">12.15</span> today.', 'Translation should be correct')
        });
    });
    suite('British to American', function () {
        let text;
        let translation;
        test('Test 1', function() {
            text = 'We watched the footie match for a while.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, 'We watched the <span class="highlight">soccer</span> match for a while.', 'Translation should be correct')
        });
        test('Test 2', function() {
            text = 'Paracetamol takes up to an hour to work.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, '<span class="highlight">Tylenol</span> takes up to an hour to work.', 'Translation should be correct')
        });
        test('Test 3', function() {
            text = 'First, caramelise the onions.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, 'First, <span class="highlight">caramelize</span> the onions.', 'Translation should be correct')
        });
        test('Test 4', function() {
            text = 'I spent the bank holiday at the funfair.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, 'I spent the <span class="highlight">public holiday</span> at the <span class="highlight">carnival</span>.', 'Translation should be correct')
        });
        test('Test 5', function() {
            text = 'I had a bicky then went to the chippy.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, 'I had a <span class="highlight">cookie</span> then went to the <span class="highlight">fish-and-chip shop</span>.', 'Translation should be correct')
        });
        test('Test 6', function() {
            text = 'I\'ve just got bits and bobs in my bum bag.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, 'I\'ve just got <span class="highlight">odds and ends</span> in my <span class="highlight">fanny pack</span>.', 'Translation should be correct')
        });
        test('Test 7', function() {
            text = 'The car boot sale at Boxted Airfield was called off.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, 'The <span class="highlight">swap meet</span> at Boxted Airfield was called off.', 'Translation should be correct')
        });
        test('Test 8', function() {
            text = 'Have you met Mrs Kalyani?';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, 'Have you met <span class="highlight">Mrs.</span> Kalyani?', 'Translation should be correct')
        });
        test('Test 9', function() {
            text = 'Prof Joyner of King\'s College, London.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, '<span class="highlight">Prof.</span> Joyner of King\'s College, London.', 'Translation should be correct')
        });
        test('Test 10', function() {
            text = 'Tea time is usually around 4 or 4.30.';
            translation = translator.british_to_american(text);
            assert.strictEqual(translation, 'Tea time is usually around 4 or <span class="highlight">4:30</span>.', 'Translation should be correct')
        });
    });
    suite('Highlight', function () {
        let text;
        let translation;
        test('Test 1', function() {
            text = 'Mangoes are my favorite fruit.';
            translation = translator.american_to_british(text);
            assert.include(translation, '<span class="highlight">favourite</span>', 'Translation should be highlighted');
        });
        test('Test 2', function() {
            text = 'I ate yogurt for breakfast.';
            translation = translator.american_to_british(text);
            assert.include(translation, '<span class="highlight">yoghurt</span>', 'Translation should be highlighted')
        });
        test('Test 3', function() {
            text = 'We watched the footie match for a while.';
            translation = translator.british_to_american(text);
            assert.include(translation, '<span class="highlight">soccer</span>', 'Translation should be highlighted')
        });
        test('Test 4', function() {
            text = 'Paracetamol takes up to an hour to work.';
            translation = translator.british_to_american(text);
            assert.include(translation, '<span class="highlight">Tylenol</span>', 'Translation should be highlighted')
        });
        
    });
});
