import mongoose from '../../config.js';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

const UserModel = mongoose.model('UsersData', userSchema);

export default UserModel;

