const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const bcrypt = require('bcrypt');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  login: { type: DataTypes.STRING, allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING, allowNull: false },
  first_name: { type: DataTypes.STRING, allowNull: false },
  last_name: { type: DataTypes.STRING, allowNull: false },
  company: { type: DataTypes.STRING },
  role: { type: DataTypes.ENUM('admin', 'stagiaire'), defaultValue: 'stagiaire' }
}, {
  tableName: 'users',
  underscored: true
});

User.addHook('beforeCreate', async (user) => {
  if (user.password_hash && !user.password_hash.startsWith('$2')) {
    user.password_hash = await bcrypt.hash(user.password_hash, 10);
  }
});
User.prototype.validatePassword = function (pwd) {
  return bcrypt.compare(pwd, this.password_hash);
};

module.exports = User;
