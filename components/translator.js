const americanOnly = require('./american-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require("./american-to-british-titles.js")
const britishOnly = require('./british-only.js')

class Translator {

    american_to_british(text) {        
        //Get all American words
        const words = Object.keys(americanOnly);
        const words_spell = Object.keys(americanToBritishSpelling);
        const words_title = Object.keys(americanToBritishTitles);
        
        let trans_text = text;

        //Translate and replace words
        words.forEach(word => {
            if (text.toLowerCase().match(new RegExp(`\\b${word}\\b`, "i"))) {
                const trans = americanOnly[word];
                trans_text = trans_text.replace(new RegExp(word, "i"), '<span class="highlight">' + trans + '</span>');
            };
        });

        words_spell.forEach(word => {
            if (text.toLowerCase().match(new RegExp(`\\b${word}\\b`, "i"))) {
                const trans = americanToBritishSpelling[word];
                trans_text = trans_text.replace(new RegExp(word, "i"), '<span class="highlight">' + trans + '</span>');
            };
        });

        words_title.forEach(word => {
            if (text.toLowerCase().match(new RegExp(word, "i"))) {
                const trans = americanToBritishTitles[word];
                const trans_up = trans.replace(trans[0], trans[0].toUpperCase());
                trans_text = trans_text.replace(new RegExp(word, "i"), '<span class="highlight">' + trans_up + '</span>');
            };
        });

        const time = trans_text.matchAll(/(\d\d?):(\d{2})/g);
        time.forEach(t => {
            trans_text = trans_text.replace(t[0], '<span class="highlight">' + t[1] + "." + t[2] + '</span>');
        });

        //Set first letter in upper case
        trans_text = trans_text.replace(trans_text[0], trans_text[0].toUpperCase());
        return trans_text;
        
    };

    british_to_american(text) {
        //Get all British words
        const words = Object.keys(britishOnly);
        const words_spell = Object.keys(americanToBritishSpelling);
        const words_title = Object.keys(americanToBritishTitles);

        let trans_text = text;

        //Translate and replace words
        words.forEach(word => {
            if (text.toLowerCase().match(new RegExp(`\\b${word}\\b`, "i"))) {
                const trans = britishOnly[word];
                trans_text = trans_text.replace(new RegExp(word, "i"), '<span class="highlight">' + trans + '</span>');
            };
        });

        words_spell.forEach(trans => {
            if (text.toLowerCase().match(new RegExp(`\\b${americanToBritishSpelling[trans]}\\b`), "i")) {
                const word = americanToBritishSpelling[trans];
                trans_text = trans_text.replace(new RegExp(word, "i"), '<span class="highlight">' + trans + '</span>');
            };
        });

        words_title.forEach(trans => {
            if (text.toLowerCase().match(new RegExp(`\\b${americanToBritishTitles[trans]}\\b`), "i")) {
                const word = americanToBritishTitles[trans];
                const trans_up = trans.replace(trans[0], trans[0].toUpperCase());
                trans_text = trans_text.replace(new RegExp(word, "i"), '<span class="highlight">' + trans_up + '</span>');
            };
        });

        const time = trans_text.matchAll(/(\d\d?)\.(\d{2})/g);
        time.forEach(t => {
            trans_text = trans_text.replace(t[0], '<span class="highlight">' + t[1] + ":" + t[2] + '</span>');
        });
        
        //Set first letter in Upper case
        trans_text = trans_text.replace(trans_text[0], trans_text[0].toUpperCase());
        return trans_text;
    };
}

module.exports = Translator;