import {
  getTimeoffs,
  getTimeoffById as getTimeoffByIdService,
  createTimeoff as createTimeoffService,
  updateTimeoff as updateTimeoffService,
  deleteTimeoff as deleteTimeoffService,
} from "../services/timeoffs.service.js";
import { send } from "../utils/helpers.js";

export const getAllTimeoffs = async (req, res, next) => {
  try {
    const employeeId = req.query.employee_id;
    const result = await getTimeoffs(employeeId);

    if (employeeId) {
      // Timeoffs filtered by employee
      send(
        res,
        200,
        true,
        `Timeoffs for employee ${employeeId} retrieved`,
        result,
      );
    } else {
      // All timeoffs
      send(res, 200, true, "All timeoffs retrieved", result);
    }
  } catch (err) {
    next(err);
  }
};

export const getTimeoffById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const timeoff = await getTimeoffByIdService(id);

    send(res, 200, true, `Timeoff ${id} retrieved`, timeoff);
  } catch (err) {
    next(err);
  }
};

export const createTimeoff = async (req, res, next) => {
  try {
    const createdTimeoff = await createTimeoffService(req.body);

    send(res, 201, true, "Timeoff created successfully", createdTimeoff);
  } catch (err) {
    next(err);
  }
};

export const updateTimeoff = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedTimeoff = await updateTimeoffService(id, req.body);

    send(res, 200, true, `Timeoff ${id} updated`, updatedTimeoff);
  } catch (err) {
    next(err);
  }
};

export const deleteTimeoff = async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteTimeoffService(id);

    send(res, 200, true, `Timeoff with id ${id} deleted`, null);
  } catch (err) {
    next(err);
  }
};
