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
                    if (!filename.includes('.')) {
                        result.push(filename);
                    }
                });
                resolve(result);
            }
        });
    },
    getSeizoenFile: function(seizoen, resolve, reject) {
        const fileName = FILE_NAME + '/' + seizoen + '/seizoen.json';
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
        const fileName = FILE_NAME + '/' + seizoen + '/seizoen.json';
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
        const dirName = FILE_NAME + '/' + seizoen;
        fs.mkdir(dirName, (err) => {
            if (err) {
                reject(err);
            }
            else {
                fs.writeFile(dirName + '/koppels.json', JSON.stringify([], undefined, 4), function(err) {
                    if (err) {
                        reject(err);
                    }
                    else {
                        fs.writeFile(dirName + '/rondes.json', JSON.stringify([], undefined, 4), function(err) {
                            if (err) {
                                reject(err);
                            }
                            else {
                                const data = {
                                    'id': seizoen,
                                    'maxKoppels': 32,
                                    'maxKoppelsPerPoule': 4,
                                    'pntWinst': 2,
                                    'pntGelijk': 1,
                                    'pntMoyenne': 0,
                                    'huidigeRonde': 0,
                                    'speelDagen': [],
                                    'afgesloten': false
                                };
                                fs.writeFile(dirName + '/seizoen.json', JSON.stringify(data, undefined, 4), function(err) {
                                    if (err) {
                                        reject(err);
                                    }
                                    else {
                                        resolve(seizoen);
                                    }
                                });
                            }
                        });
                    }
                });
            }
        })
    },
};

module.exports = seizoenRepo;
