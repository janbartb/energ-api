const fs = require('fs');
const FILE_NAME = './assets';

const seizoenRepo = {
    // get seizoenen
    get: function(resolve, reject) {
        fs.readdir(FILE_NAME, function(err, data) {
            if (err) {
                reject(err);
            }
            else {
                let result = [];
                data.forEach(filename => {
                    if (filename.startsWith('seizoen-')) {
                        result.push(filename);
                    }
                });
                resolve(result);
            }
        });
    },
    getSeizoenFile: function(seizoen, resolve, reject) {
        const fileName = FILE_NAME + `/seizoen-${seizoen}.json`;
        fs.readFile(fileName, function(err, data) {
            if (err) {
                reject(err);
            }
            else {
                resolve(JSON.parse(data));
            }
        });
    },
    saveSeizoenFile: function(seizoen, data, resolve, reject) {
        const fileName = FILE_NAME + `/seizoen-${seizoen}.json`;
        fs.writeFile(fileName, JSON.stringify(data, undefined, 4), function(err) {
            if (err) {
                reject(err);
            }
            else {
                resolve(data);
            }
        });
    },
    // create seizoen
    create: function(seizoen, resolve, reject) {
        const fileName = FILE_NAME + `/seizoen-${seizoen}.json`;
        const data = {
            'jaar': seizoen,
            'startMaand': 1,
            'maanden': []
        };
        fs.writeFile(fileName, JSON.stringify(data, undefined, 4), function(err) {
            if (err) {
                reject(err);
            }
            else {
                resolve(data);
            }
        });
    },
};

module.exports = seizoenRepo;
