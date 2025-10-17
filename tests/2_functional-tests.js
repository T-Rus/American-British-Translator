const chai = require('chai');
const chaiHttp = require('chai-http');
const assert = chai.assert;
const server = require('../server.js');

chai.use(chaiHttp);

let Translator = require('../components/translator.js');

suite('Functional Tests', () => {
    const text = 'Mangoes are my favorite fruit.';
    test('Translation with text and locale fields', function (done){
        chai
        .request(server)
        .keepOpen()
        .post('/api/translate')
        .send({
            text: text,
            locale: 'american-to-british'
        })
        .end(function (err, res) {
            assert.equal(res.status, 200, 'Response status should be 200');
            assert.equal(res.type, 'application/json', 'The response type should be json');
            assert.equal(res.body.text, text, 'The text response should be the same as the input text');
            assert.equal(res.body.translation, 'Mangoes are my <span class="highlight">favourite</span> fruit.', 'The translation response should be correct');
            done();
        });
    });
    test('Translation with text and invalid locale fields', function (done){
        chai
        .request(server)
        .keepOpen()
        .post('/api/translate')
        .send({
            text: text,
            locale: 'french-to-english'
        })
        .end(function (err, res) {
            assert.equal(res.status, 200, 'Response status should be 200');
            assert.equal(res.type, 'application/json', 'The response type should be json');
            assert.equal(res.body.error, 'Invalid value for locale field', 'The error response should be correct');
            done();
        });
    });
    test('Translation with missing text field', function (done){
        chai
        .request(server)
        .keepOpen()
        .post('/api/translate')
        .send({
            text: undefined,
            locale: 'american-to-british'
        })
        .end(function (err, res) {
            assert.equal(res.status, 200, 'Response status should be 200');
            assert.equal(res.type, 'application/json', 'The response type should be json');
            assert.equal(res.body.error, 'Required field(s) missing', 'The error response should be correct');
            done();
        });
    });
    test('Translation with missing locale field', function (done){
        chai
        .request(server)
        .keepOpen()
        .post('/api/translate')
        .send({
            text: text,
            locale: undefined
        })
        .end(function (err, res) {
            assert.equal(res.status, 200, 'Response status should be 200');
            assert.equal(res.type, 'application/json', 'The response type should be json');
            assert.equal(res.body.error, 'Required field(s) missing', 'The error response should be correct');
            done();
        });
    });
    test('Translation with empty text', function (done){
        chai
        .request(server)
        .keepOpen()
        .post('/api/translate')
        .send({
            text: "",
            locale: 'american-to-british'
        })
        .end(function (err, res) {
            assert.equal(res.status, 200, 'Response status should be 200');
            assert.equal(res.type, 'application/json', 'The response type should be json');
            assert.equal(res.body.error, 'No text to translate', 'The error response should be correct');
            done();
        });
    });
    test('Translation with text that needs no translation', function (done){
        chai
        .request(server)
        .keepOpen()
        .post('/api/translate')
        .send({
            text: text,
            locale: 'british-to-american'
        })
        .end(function (err, res) {
            assert.equal(res.status, 200, 'Response status should be 200');
            assert.equal(res.type, 'application/json', 'The response type should be json');
            assert.equal(res.body.text, text, 'The text response should be the same as the input text');
            assert.equal(res.body.translation, 'Everything looks good to me!', 'The translation response should be correct');
            done();
        });
    });
});
