
import USER from '../../Db/models/user.model.js';
import { ApiError } from '../../utils/Error/apiError.helper.js';
import { compareHash } from '../../utils/index.js';


export const signup = async ({ name, email, password, phone, age }) => {
  const chkUser = await USER.findOne({ email });
  if (chkUser) {
    throw new ApiError('Email already Exists.', 409);
  }
  ///el hash w el encrypt f el pre save f el USER model
  await USER.create({
    name,
    email,
    password,
    phone,
    age,
  });
};
export const login = async ({ email, password }) => {
  const user = await USER.findOne({ email });
  if (!user) {
    throw new ApiError('invalid email or password', 401);
  }
  const chkPassword = await compareHash(password, user.password);
  if (!chkPassword) {
    throw new ApiError('invalid email or password', 401);
  }
  const token = user.generateToken();
  return token;
};
export const updateUser = async (user, changes) => {
  if (!user) {
    throw new ApiError('user not found', 401);
  }
  if (changes.password) {
    delete changes.password;
  }
  //m3mwl handle f mongooseErrorHandler asln
  if (changes.email && changes.email !== user.email) {
    const chkEmail = await USER.findOne({ email: changes.email });
    if (chkEmail) {
      throw new ApiError('email already exist ', 409);
    }
  }
  Object.assign(user, changes);
  await user.save();
};
export const deleteUser = async (user) => {
  if (!user) throw new ApiError('User not found', 404);
  await USER.findByIdAndDelete(user.id);
};
