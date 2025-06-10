const Indicator = require('./indicator.model.js');
const Factor = require('./factor.model.js');
const Process = require('./process.model.js');
const Organization = require('./organization.model.js');
const ProcessIndicatorFactor = require('./process_indicator_factor.model.js');
const Audit = require('./audit.model.js');
const AuditProcess = require('./audit_process.model.js');
const AuditProcessIndicator = require('./audit_process_indicator.model.js');
const AuditProcessMatrix = require('./audit_process_matrix.model.js');

// Relación uno a muchos entre Factor y Organization
Factor.belongsTo(Organization, { foreignKey: 'organizationId', as: 'organization' });

// Relacion uno a muchos entre Audit y Organization
Audit.belongsTo(Organization, { foreignKey: 'organizationId', as: 'organization' });

// Relaciones
ProcessIndicatorFactor.belongsTo(Factor, { foreignKey: 'factor', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
ProcessIndicatorFactor.belongsTo(Indicator, { foreignKey: 'indicator', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
ProcessIndicatorFactor.belongsTo(Process, { foreignKey: 'process', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

AuditProcess.belongsTo(Audit, { foreignKey: 'audit_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
AuditProcess.belongsTo(Process, { foreignKey: 'process_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });

AuditProcessIndicator.belongsTo(Audit, { foreignKey: 'audit_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
AuditProcessIndicator.belongsTo(Process, { foreignKey: 'process_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
AuditProcessIndicator.belongsTo(Indicator, { foreignKey: 'indicator_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });

AuditProcessMatrix.belongsTo(Audit, { foreignKey: 'audit_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
AuditProcessMatrix.belongsTo(Process, { foreignKey: 'process_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
AuditProcessMatrix.belongsTo(Indicator, { foreignKey: 'indicator1_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
AuditProcessMatrix.belongsTo(Indicator, { foreignKey: 'indicator2_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });