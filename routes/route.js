const express = require('express');
const router = express.Router();

const { newModel } = require("../controller/create");
const {getTestData} = require("../controller/TestData");
const {testDataById} = require("../controller/testDataById");
const {updateTest} = require("../controller/updateTest");
const {deleteTest} = require("../controller/deleteTest");

router.post("/test", newModel);
router.get("/test", getTestData);
router.get("/test/:id", testDataById);
router.put("/test/:id",updateTest);
router.delete("/test/delete/:id",deleteTest);

module.exports = router;