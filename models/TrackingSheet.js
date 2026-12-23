const mongoose = require('mongoose');

const IssueRowSchema = new mongoose.Schema({
  defectScrap: { type: String, default: '' },
  problem: { type: String, default: '' },
  rootCause: { type: String, default: '' },
  containmentAction: { type: String, default: '' },
  pcNumber: { type: String, default: '' },
  enteredBy: { type: String, default: '' },
  actionTakenBy: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
}, { _id: false });

const HourDataSchema = new mongoose.Schema({
  hourKey: { type: String, required: true },
  blockIndex: { type: Number, required: true }, // 0: 1st 3hrs, 1: 2nd 3hrs, 2: 3rd 3hrs, 3: 4th 3hrs
  plan: { type: Number, default: null },
  achievement: { type: Number, default: null },
  loss: { type: Number, default: null },
  defectScrap: { type: String, default: '' },
  flashKg: { type: Number, default: null },
  issues: {
    type: [IssueRowSchema],
    default: () => [
      { defectScrap: '', problem: '', rootCause: '', containmentAction: '', pcNumber: '', enteredBy: '', actionTakenBy: '' },
      { defectScrap: '', problem: '', rootCause: '', containmentAction: '', pcNumber: '', enteredBy: '', actionTakenBy: '' },
      { defectScrap: '', problem: '', rootCause: '', containmentAction: '', pcNumber: '', enteredBy: '', actionTakenBy: '' },
      { defectScrap: '', problem: '', rootCause: '', containmentAction: '', pcNumber: '', enteredBy: '', actionTakenBy: '' },
      { defectScrap: '', problem: '', rootCause: '', containmentAction: '', pcNumber: '', enteredBy: '', actionTakenBy: '' }
    ]
  }
}, { _id: false });

const TrackingSheetSchema = new mongoose.Schema({
  date: { 
    type: String, 
    required: true,
    index: true 
  }, // Format: YYYY-MM-DD
  shiftType: { 
    type: String, 
    required: true, 
    enum: ['DAY', 'NIGHT'],
    index: true 
  },
  shiftCrew: { 
    type: String, 
    enum: ['A', 'B', 'C'], 
    default: 'A' 
  },
  hours: [HourDataSchema],
  lastSavedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Ensure unique document per date + shiftType
TrackingSheetSchema.index({ date: 1, shiftType: 1 }, { unique: true });

const TrackingSheet = mongoose.model('TrackingSheet', TrackingSheetSchema);
const TlhTrackingSheet = mongoose.model('TlhTrackingSheet', TrackingSheetSchema, 'tlhtrackingsheets');

TrackingSheet.getModelForBoard = function (boardType) {
  return String(boardType || '').toUpperCase() === 'TLH' ? TlhTrackingSheet : TrackingSheet;
};

module.exports = TrackingSheet;
