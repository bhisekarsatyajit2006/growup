const Team = require('../models/Team');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const listTeam = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.active !== 'all') {
    filter.isActive = req.query.active === 'false' ? false : true;
  }
  const team = await Team.find(filter).populate('userAccount', 'name email role').sort({ order: 1, createdAt: 1 });
  res.status(200).json(new ApiResponse(200, { team }, 'Team fetched'));
});

const createTeamMember = asyncHandler(async (req, res) => {
  const member = await Team.create(req.body);
  res.status(201).json(new ApiResponse(201, { member }, 'Team member created'));
});

const updateTeamMember = asyncHandler(async (req, res) => {
  const member = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!member) throw new ApiError(404, 'Team member not found');
  res.status(200).json(new ApiResponse(200, { member }, 'Team member updated'));
});

const deleteTeamMember = asyncHandler(async (req, res) => {
  const member = await Team.findByIdAndDelete(req.params.id);
  if (!member) throw new ApiError(404, 'Team member not found');
  res.status(200).json(new ApiResponse(200, null, 'Team member deleted'));
});

module.exports = { listTeam, createTeamMember, updateTeamMember, deleteTeamMember };
