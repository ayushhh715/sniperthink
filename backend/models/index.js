const User = require('./User');
const File = require('./File');
const Job = require('./Job');
const Result = require('./Result');

// Define Associations
User.hasMany(File, { foreignKey: 'user_id', as: 'files' });
File.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

File.hasOne(Job, { foreignKey: 'file_id', as: 'job' });
Job.belongsTo(File, { foreignKey: 'file_id', as: 'file' });

Job.hasOne(Result, { foreignKey: 'job_id', as: 'result' });
Result.belongsTo(Job, { foreignKey: 'job_id', as: 'job' });

module.exports = { User, File, Job, Result };
