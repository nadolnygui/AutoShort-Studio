const Profile = require("./Profile");
const Project = require("./Project");
const Script = require("./Script");
const User = require("./User");

User.hasMany(Profile, {
    foreignKey: "user_id"
});

Profile.belongsTo(User, {
    foreignKey: "user_id"
});

Profile.hasMany(Project, {
    foreignKey: "profile_id"
});

Project.belongsTo(Profile, {
    foreignKey: "profile_id"
});

Project.hasOne(Script, {
    foreignKey: "project_id"
});

Script.belongsTo(Project, {
    foreignKey: "project_id"
});

module.exports = {
    Profile,
    Project,
    Script,
    User
};