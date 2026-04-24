const express = require('express');
const routes = express.Router();

const CreateFileController = require('../app/Controllers/CreateFileController');
const DeleteFileController = require('../app/Controllers/DeleteFileController');

routes.post('/files', CreateFileController.handle);
routes.delete('/files/:name', DeleteFileController.handle);

module.exports = routes;
