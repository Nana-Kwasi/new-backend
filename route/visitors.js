
// route visitor
// const express = require('express');
// const router = express.Router();
// const visitorsController = require('../controllers/visitorsLogsController');



// // Existing routes
// router.get('/by-phone', visitorsController.getVisitorLogsByPhoneNumber);
// router.get('/:id', visitorsController.getVisitorLogById);
// router.post('/', visitorsController.createVisitorLog);
// router.put('/:id', visitorsController.updateVisitorLog);
// router.delete('/:id', visitorsController.deleteVisitorLog);
// router.get('/check-telephone/:telephone', visitorsController.checkTelephoneExists);



const express = require('express');
const visitorsController = require('../controllers/visitorsLogsController');
const authMiddleware = require('../middleware/auth')
const router = express.Router();


router.get('/index', authMiddleware, async (req, res) => {
    const { branch } = req.query;
  
    if (!branch) {
      return res.status(400).json({ error: 'Branch parameter is required' });
    }
  
    try {
      const result = await pool.query(
        'SELECT * FROM visitor_log WHERE branch = $1 OR branchName = $1', 
        [branch]
      );
  
      console.log(`Fetched ${result.rows.length} visitor logs for branch: ${branch}`);
  
      res.json(result.rows);
    } catch (err) {
      console.error(`Error fetching visitor logs for branch ${branch}:`, err);
      res.status(500).json({ error: 'Failed to fetch visitor logs' });
    }
  });

  
router.get('/check-telephone/:telephone', visitorsController.checkTelephoneExists);
router.get('/', authMiddleware, visitorsController.getAllVisitorLogs);
router.get('/by-phone', authMiddleware, visitorsController.getVisitorLogsByPhoneNumber);
router.get('/:id', authMiddleware, visitorsController.getVisitorLogById);
router.post('/', authMiddleware, visitorsController.createVisitorLog);
router.put('/:id', authMiddleware, visitorsController.updateVisitorLog);
router.delete('/:id', authMiddleware, visitorsController.deleteVisitorLog);

module.exports = router;