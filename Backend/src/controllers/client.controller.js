const { Client } = require('../models/Client');
const { Lead } = require('../models/Lead');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

const convertLeadToClient = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.leadId);
  if (!lead) throw new ApiError(404, 'Lead not found');

  const existingClient = await Client.findOne({ convertedFromLead: lead._id });
  if (existingClient) {
    throw new ApiError(409, 'Lead has already been converted to a client');
  }

  const client = await Client.create({
    businessName: req.body.businessName || lead.businessName || lead.fullName,
    contactPerson: lead.fullName,
    phone: lead.mobileNumber,
    email: lead.email || '',
    activeServices: req.body.activeServices || (lead.requiredService ? [lead.requiredService] : []),
    contractValue: req.body.contractValue ?? 0,
    status: req.body.status || 'active',
    convertedFromLead: lead._id,
    notes: req.body.notes ?? lead.adminNotes ?? '',
  });

  lead.status = 'converted';
  await lead.save();

  res.status(201).json(new ApiResponse(201, { client, lead }, 'Lead converted to client'));
});

const createClient = asyncHandler(async (req, res) => {
  const client = await Client.create(req.body);
  res.status(201).json(new ApiResponse(201, { client }, 'Client created'));
});

const listClients = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.search) {
    const regex = new RegExp(req.query.search.trim(), 'i');
    filter.$or = [{ businessName: regex }, { contactPerson: regex }, { phone: regex }, { email: regex }];
  }

  const [clients, total] = await Promise.all([
    Client.find(filter).populate('convertedFromLead', 'inquiryType requiredService').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Client.countDocuments(filter),
  ]);

  res.status(200).json(new ApiResponse(200, { clients }, 'Clients fetched', buildPaginationMeta(page, limit, total)));
});

const getClientById = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id).populate('convertedFromLead');
  if (!client) throw new ApiError(404, 'Client not found');
  res.status(200).json(new ApiResponse(200, { client }, 'Client fetched'));
});

const updateClient = asyncHandler(async (req, res) => {
  const client = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!client) throw new ApiError(404, 'Client not found');
  res.status(200).json(new ApiResponse(200, { client }, 'Client updated'));
});

const deleteClient = asyncHandler(async (req, res) => {
  const client = await Client.findByIdAndDelete(req.params.id);
  if (!client) throw new ApiError(404, 'Client not found');
  res.status(200).json(new ApiResponse(200, null, 'Client deleted'));
});

module.exports = {
  convertLeadToClient,
  createClient,
  listClients,
  getClientById,
  updateClient,
  deleteClient,
};
