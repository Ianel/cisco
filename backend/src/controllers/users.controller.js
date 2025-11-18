import {
  getUsers,
  getCurrentUser as getCurrentUserService,
  updateUser as updateUserService,
  deleteUser as deleteUserService,
} from "../services/users.service.js";
import { send } from "../utils/helpers.js";

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await getUsers();

    send(res, 200, true, "All users retrieved", users);
  } catch (err) {
    next(err);
  }
};

export const getCurrentUser = async (req, res, next) => {
  try {
    const user = await getCurrentUserService(req);

    send(res, 200, true, "Current user retrieved", user);
  } catch (err) {
    next(err);
  }
};

export const updateUsers = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedUser = await updateUserService(id, req.body);

    send(res, 200, true, `User ${id} updated`, updatedUser);
  } catch (err) {
    next(err);
  }
};

export const deleteUsers = async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteUserService(id);

    send(res, 200, true, `User ${id} deleted`, null);
  } catch (err) {
    next(err);
  }
};
