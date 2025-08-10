const express = require('express');
const router = express.Router();
const { 
  getStudents,
  getStudentByUUID,
  getStudentById,
  createStudent,
  updateStudentByUUID,
  updateStudent,
  deleteStudentByUUID,
  deleteStudent,
  toggleEmailsByUUID,
  toggleEmails
} = require('../controllers/studentController');

const {
  getCodeforcesProfile,
  getContestHistory,
  getProblemSolvingData
} = require('../controllers/codeforcesController');

// Student CRUD routes (UUID-based - primary)
router.route('/')
  .get(getStudents)
  .post(createStudent);

// UUID-based routes (primary)
router.route('/:uuid')
  .get(getStudentByUUID)
  .put(updateStudentByUUID)
  .delete(deleteStudentByUUID);

router.route('/:uuid/toggle-emails')
  .put(toggleEmailsByUUID);

// UUID-based Codeforces data routes
router.route('/:uuid/codeforces')
  .get(getCodeforcesProfile);

router.route('/:uuid/contests')
  .get(getContestHistory);

router.route('/:uuid/problems')
  .get(getProblemSolvingData);

// Legacy routes for backward compatibility (ObjectId-based)
router.route('/id/:id')
  .get(getStudentById)
  .put(updateStudent)
  .delete(deleteStudent);

router.route('/id/:id/toggle-emails')
  .put(toggleEmails);

// Legacy Codeforces data routes
router.route('/id/:id/codeforces')
  .get(getCodeforcesProfile);

router.route('/id/:id/contests')
  .get(getContestHistory);

router.route('/id/:id/problems')
  .get(getProblemSolvingData);

module.exports = router;
