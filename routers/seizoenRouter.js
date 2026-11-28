const express = require('express');
let seizoenRepo = require('../repos/seizoenRepo');

function seizoenRoutes() {
    const seizoenRouter = express.Router();

    // SEIZOENEN
    seizoenRouter.route('/')
        .post((req, res, next) => {
            const seiz = req.body;
            const seizoen = Number(seiz);
            seizoenRepo.create(seizoen, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Seizoen ${seiz} succesvol aangemaakt.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        })
        .get((req, res, next) => {
            seizoenRepo.get(function(data) {
                res.status(200).json({
                    "status": 200,
                    "statusText": "OK",
                    "message": "Seizoenen opgehaald.",
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        });

    // EEN SEIZOEN
    seizoenRouter.route('/:seizoen')
        .post((req, res, next) => {
            seizoenRepo.saveSeizoenFile(req.params.seizoen, req.body, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Seizoen ${req.params.seizoen} succesvol opgeslagen.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        })
        .get((req, res, next) => {
            seizoenRepo.getSeizoenFile(req.params.seizoen, function(data) {
                res.status(200).json({
                    "status": 200,
                    "statusText": "OK",
                    "message": `Seizoendata ${req.params.seizoen} opgehaald.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        });

    return seizoenRouter;
};

module.exports = seizoenRoutes;
