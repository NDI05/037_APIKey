'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');

const namaFileIni = path.basename(__filename);
const environment = process.env.NODE_ENV || 'development';
const konfigurasi = require(path.join(__dirname, '..', 'config', 'config.js'))[environment];

const db = {};

let sequelizeInstance;

if (konfigurasi.use_env_variable) {
    sequelizeInstance = new Sequelize(process.env[konfigurasi.use_env_variable], konfigurasi);
} else {
    sequelizeInstance = new Sequelize(
        konfigurasi.database,
        konfigurasi.username,
        konfigurasi.password,
        konfigurasi
    );
}

fs.readdirSync(__dirname)
    .filter((file) => {
        const bukanFileTersembunyi = file.indexOf('.') !== 0;
        const bukanFileIni = file !== namaFileIni;
        const adalahFileJs = file.slice(-3) === '.js';
        const bukanFileTest = file.indexOf('.test.js') === -1;
        
        return bukanFileTersembunyi && bukanFileIni && adalahFileJs && bukanFileTest;
    })
    .forEach((file) => {
        const model = require(path.join(__dirname, file))(sequelizeInstance, Sequelize.DataTypes);
        db[model.name] = model;
    });

Object.keys(db).forEach((namaModel) => {
    if (db[namaModel].associate) {
        db[namaModel].associate(db);
    }
});

db.sequelize = sequelizeInstance;
db.Sequelize = Sequelize;

module.exports = db;
