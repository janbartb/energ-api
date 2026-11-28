const express = require('express');
let voorschotRepo = require('../repos/voorschotRepo');

function voorschotRoutes() {
    const voorschotRouter = express.Router();

    // VOORSCHOTTEN
    voorschotRouter.route('/')
        .post((req, res, next) => {
            const content = req.body;
            voorschotRepo.save(content, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Voorschotten succesvol opgeslagen.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        })
        .get((req, res, next) => {
            voorschotRepo.get(function(data) {
                res.status(200).json({
                    "status": 200,
                    "statusText": "OK",
                    "message": "Voorschotten opgehaald.",
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        });

    return voorschotRouter;
};

module.exports = voorschotRoutes;
