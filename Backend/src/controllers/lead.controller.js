const { Lead } = require('../models/Lead');
const { User } = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');
const { notifyNewLead } = require('../services/notificationService');

const createLeadRecord = async (req, res, inquiryType) => {
  const lead = await Lead.create({ ...req.body, inquiryType });
  notifyNewLead(lead).catch((err) => console.error('Lead notification failed:', err.message));
  res.status(201).json(new ApiResponse(201, { lead }, 'Lead submitted successfully'));
};

const submitAuditLead = asyncHandler((req, res) => createLeadRecord(req, res, 'business_audit'));
const submitContactLead = asyncHandler((req, res) => createLeadRecord(req, res, 'contact'));

const listLeads = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};

  if (req.query.status) filter.status = req.query.status;
  if (req.query.inquiryType) filter.inquiryType = req.query.inquiryType;
  if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;
  if (req.query.search) {
    const regex = new RegExp(req.query.search.trim(), 'i');
    filter.$or = [{ fullName: regex }, { businessName: regex }, { mobileNumber: regex }, { email: regex }];
  }

  const [leads, total] = await Promise.all([
    Lead.find(filter).populate('assignedTo', 'name email role').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Lead.countDocuments(filter),
  ]);

  res.status(200).json(new ApiResponse(200, { leads }, 'Leads fetched', buildPaginationMeta(page, limit, total)));
});

const getLeadById = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id).populate('assignedTo', 'name email role');
  if (!lead) throw new ApiError(404, 'Lead not found');
  res.status(200).json(new ApiResponse(200, { lead }, 'Lead fetched'));
});

const updateLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!lead) throw new ApiError(404, 'Lead not found');
  res.status(200).json(new ApiResponse(200, { lead }, 'Lead updated'));
});

const assignLead = asyncHandler(async (req, res) => {
  const { assignedTo } = req.body;
  if (assignedTo) {
    const assignee = await User.findById(assignedTo);
    if (!assignee || !assignee.isActive) {
      throw new ApiError(404, 'Assignee user not found or inactive');
    }
  }

  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { assignedTo: assignedTo || null },
    { new: true }
  ).populate('assignedTo', 'name email role');

  if (!lead) throw new ApiError(404, 'Lead not found');
  res.status(200).json(new ApiResponse(200, { lead }, 'Lead assignment updated'));
});

const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) throw new ApiError(404, 'Lead not found');
  res.status(200).json(new ApiResponse(200, null, 'Lead deleted'));
});

module.exports = {
  submitAuditLead,
  submitContactLead,
  listLeads,
  getLeadById,
  updateLead,
  assignLead,
  deleteLead,
};
