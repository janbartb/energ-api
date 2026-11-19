const express = require('express');
let seizoenRepo = require('../repos/seizoenRepo');
let koppelRepo = require('../repos/koppelRepo');
let rondeRepo = require('../repos/rondeRepo');

function seizoenRoutes() {
    const seizoenRouter = express.Router();

    // SEIZOENEN
    seizoenRouter.route('/')
        .post((req, res, next) => {
            const seiz = req.body;
            const seizoen = Array.isArray(seiz) ? seiz[0] : seiz;
            seizoenRepo.create(seizoen, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Seizoen ${data} succesvol aangemaakt.`,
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

    seizoenRouter.route('/:seizoen/seizoen')
        .post((req, res, next) => {
            seizoenRepo.saveSeizoenFile(req.params.seizoen, req.body, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Instellingen seizoen ${data.id} succesvol opgeslagen.`,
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
                    "message": `Seizoendata ${data.id} opgehaald.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        });

    // KOPPELS
    seizoenRouter.route('/:seizoen/koppels')
        .get((req, res, next) => {
            koppelRepo.get(req.params.seizoen, function(data) {
                res.status(200).json({
                    "status": 200,
                    "statusText": "OK",
                    "message": "Koppels opgehaald.",
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        })
        .post((req, res, next) => {
            koppelRepo.save(req.params.seizoen, req.body, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Koppels seizoen ${req.params.seizoen} succesvol opgeslagen.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        });

    // RONDES
    seizoenRouter.route('/:seizoen/rondes')
        .get((req, res, next) => {
            rondeRepo.get(req.params.seizoen, function(data) {
                res.status(200).json({
                    "status": 200,
                    "statusText": "OK",
                    "message": "Rondes opgehaald.",
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        })
        .post((req, res, next) => {
            rondeRepo.save(req.params.seizoen, req.body, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Rondes seizoen ${req.params.seizoen} succesvol opgeslagen.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        });

    seizoenRouter.route('/:seizoen/rondes/aanmaken')
        .post((req, res, next) => {
            rondeRepo.create(req.params.seizoen, req.body, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Rondes seizoen ${req.params.seizoen} succesvol aangemaakt.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        });

    seizoenRouter.route('/:seizoen/rondes/file/:filename')
        .get((req, res, next) => {
            rondeRepo.getFile(req.params.seizoen, req.params.filename, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Ronde ${req.params.filename} seizoen ${req.params.seizoen} succesvol opgehaald.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        })
        .post((req, res, next) => {
            rondeRepo.saveFile(req.params.seizoen, req.params.filename, req.body, function(data) {
                res.status(201).json({
                    "status": 201,
                    "statusText": "Created",
                    "message": `Ronde ${req.params.filename} seizoen ${req.params.seizoen} succesvol opgeslagen.`,
                    "data": data
                });
            }, function(err) {
                next(err);
            });
        });

    return seizoenRouter;
};

module.exports = seizoenRoutes;
