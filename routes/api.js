'use strict';

const Translator = require('../components/translator.js');

module.exports = function (app) {
  
  const translator = new Translator();

  app.route('/api/translate')
    .post((req, res) => {
      if (req.body.text === undefined || req.body.locale === undefined) {
        res.json({ error: 'Required field(s) missing' });
      } else {
        if (req.body.text === "") {
        res.json({ error: 'No text to translate' });
        } else {
          if (req.body.locale === "american-to-british") {
            const trans_a2b = translator.american_to_british(req.body.text);
            if (req.body.text === trans_a2b) {
              res.json({ 
              text: req.body.text,
              translation: 'Everything looks good to me!' })
            } else {
              res.json({ 
                text: req.body.text,
                translation: trans_a2b });
            };
          } else if (req.body.locale === "british-to-american") {
            const trans_b2a = translator.british_to_american(req.body.text);
            if (req.body.text === trans_b2a) {
              res.json({ 
              text: req.body.text,
              translation: 'Everything looks good to me!' })
            } else {
              res.json({ 
                text: req.body.text,
                translation: trans_b2a });
            };
          } else {
            res.json({ error: 'Invalid value for locale field' });
          };
        };
      };
      
    });
};
