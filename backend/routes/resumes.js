const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const { protect } = require('../middleware/auth');

// Validation helper for inputs
const validateResumeInput = (data) => {
  const errors = [];
  if (!data.name || data.name.trim() === '') errors.push('Name is required');
  if (!data.email || data.email.trim() === '') {
    errors.push('Email is required');
  } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(data.email)) {
    errors.push('Email is invalid');
  }
  if (!data.phone || data.phone.trim() === '') errors.push('Phone is required');
  if (!data.address || data.address.trim() === '') errors.push('Address is required');
  
  // Validation for education
  if (data.education && Array.isArray(data.education)) {
    data.education.forEach((edu, idx) => {
      if (!edu.institution || edu.institution.trim() === '') {
        errors.push(`Education #${idx + 1}: Institution is required`);
      }
      if (!edu.degree || edu.degree.trim() === '') {
        errors.push(`Education #${idx + 1}: Degree is required`);
      }
      if (!edu.year || edu.year.trim() === '') {
        errors.push(`Education #${idx + 1}: Year is required`);
      }
    });
  }

  // Validation for experience
  if (data.experience && Array.isArray(data.experience)) {
    data.experience.forEach((exp, idx) => {
      if (!exp.company || exp.company.trim() === '') {
        errors.push(`Experience #${idx + 1}: Company is required`);
      }
      if (!exp.role || exp.role.trim() === '') {
        errors.push(`Experience #${idx + 1}: Role is required`);
      }
      if (!exp.duration || exp.duration.trim() === '') {
        errors.push(`Experience #${idx + 1}: Duration is required`);
      }
      if (!exp.description || exp.description.trim() === '') {
        errors.push(`Experience #${idx + 1}: Description is required`);
      }
    });
  }

  return errors;
};

// @route   POST /api/resumes
// @desc    Create a new resume
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const errors = validateResumeInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    if (!global.dbConnected) {
      global.inMemoryResumes = global.inMemoryResumes || [];
      const resume = {
        _id: 'mem_res_' + Math.random().toString(36).substr(2, 9),
        ...req.body,
        userId: req.user.id,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      global.inMemoryResumes.push(resume);
      return res.status(201).json({ success: true, data: resume });
    }

    const resumeData = {
      ...req.body,
      userId: req.user.id,
    };

    const resume = await Resume.create(resumeData);
    return res.status(201).json({ success: true, data: resume });
  } catch (error) {
    console.error('Create Resume API Error:', error.message);
    return res.status(500).json({ success: false, error: 'Server error creating resume database entry' });
  }
});

// @route   GET /api/resumes
// @desc    Get all resumes of current user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    if (!global.dbConnected) {
      global.inMemoryResumes = global.inMemoryResumes || [];
      const resumes = global.inMemoryResumes.filter(r => r.userId === req.user.id);
      return res.json({ success: true, data: resumes });
    }

    const resumes = await Resume.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    return res.json({ success: true, data: resumes });
  } catch (error) {
    console.error('Fetch Resumes API Error:', error.message);
    return res.status(500).json({ success: false, error: 'Server error fetching resumes list' });
  }
});

// @route   GET /api/resumes/:id
// @desc    Get single resume details (Public view - no authentication required for sharing link!)
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    if (!global.dbConnected) {
      global.inMemoryResumes = global.inMemoryResumes || [];
      const resume = global.inMemoryResumes.find(r => r._id === req.params.id);
      if (!resume) {
        return res.status(404).json({ success: false, error: 'Resume not found' });
      }
      return res.json({ success: true, data: resume });
    }

    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, error: 'Resume not found' });
    }
    return res.json({ success: true, data: resume });
  } catch (error) {
    console.error('Get Resume By ID API Error:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, error: 'Resume not found' });
    }
    return res.status(500).json({ success: false, error: 'Server error retrieving resume details' });
  }
});

// @route   PUT /api/resumes/:id
// @desc    Update an existing resume
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const errors = validateResumeInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    if (!global.dbConnected) {
      global.inMemoryResumes = global.inMemoryResumes || [];
      const idx = global.inMemoryResumes.findIndex(r => r._id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ success: false, error: 'Resume not found' });
      }

      // Verify ownership
      if (global.inMemoryResumes[idx].userId !== req.user.id) {
        return res.status(403).json({ success: false, error: 'Not authorized to modify this resume entry' });
      }

      global.inMemoryResumes[idx] = {
        ...global.inMemoryResumes[idx],
        ...req.body,
        updatedAt: new Date()
      };

      return res.json({ success: true, data: global.inMemoryResumes[idx] });
    }

    let resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, error: 'Resume not found' });
    }

    // Verify ownership
    if (resume.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: 'Not authorized to modify this resume entry' });
    }

    resume = await Resume.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.json({ success: true, data: resume });
  } catch (error) {
    console.error('Update Resume API Error:', error.message);
    return res.status(500).json({ success: false, error: 'Server error updating resume entry' });
  }
});

// @route   DELETE /api/resumes/:id
// @desc    Delete a resume
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    if (!global.dbConnected) {
      global.inMemoryResumes = global.inMemoryResumes || [];
      const idx = global.inMemoryResumes.findIndex(r => r._id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ success: false, error: 'Resume not found' });
      }

      // Verify ownership
      if (global.inMemoryResumes[idx].userId !== req.user.id) {
        return res.status(403).json({ success: false, error: 'Not authorized to delete this resume entry' });
      }

      global.inMemoryResumes.splice(idx, 1);
      return res.json({ success: true, message: 'Resume deleted successfully' });
    }

    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, error: 'Resume not found' });
    }

    // Verify ownership
    if (resume.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: 'Not authorized to delete this resume entry' });
    }

    await resume.deleteOne();
    return res.json({ success: true, message: 'Resume deleted successfully' });
  } catch (error) {
    console.error('Delete Resume API Error:', error.message);
    return res.status(500).json({ success: false, error: 'Server error deleting resume entry' });
  }
});

module.exports = router;
