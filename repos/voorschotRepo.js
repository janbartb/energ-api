const fs = require('fs');
const FILE_NAME = './assets/voorschot.json';

const voorschotRepo = {
    // get voorschotten
    get: function(resolve, reject) {
        fs.readFile(FILE_NAME, function(err, data) {
            if (err) {
                reject(err);
            }
            else {
                resolve(JSON.parse(data));
            }
        });
    },
    save: function(data, resolve, reject) {
        fs.writeFile(FILE_NAME, JSON.stringify(data, undefined, 4), function(err) {
            if (err) {
                reject(err);
            }
            else {
                resolve(data);
            }
        });
    },
};

module.exports = voorschotRepo;
