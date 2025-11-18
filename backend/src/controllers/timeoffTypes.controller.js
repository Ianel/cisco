import {
  getTimeoffTypes,
  getTimeoffTypeById as getTimeoffTypeByIdService,
  createTimeoffType as createTimeoffTypeService,
  updateTimeoffType as updateTimeoffTypeService,
  deleteTimeoffType as deleteTimeoffTypeService,
} from "../services/timeoffTypes.service.js";
import { send } from "../utils/helpers.js";

export const getAllTimeoffTypes = async (req, res, next) => {
  try {
    const { label } = req.query;
    const result = await getTimeoffTypes(label);

    if (label) {
      // Single timeoff type found by label
      send(
        res,
        200,
        true,
        `Timeoff type with label "${label}" retrieved`,
        result,
      );
    } else {
      // All timeoff types
      send(res, 200, true, "All timeoff types retrieved", result);
    }
  } catch (err) {
    next(err);
  }
};

export const getTimeoffTypeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const timeoffType = await getTimeoffTypeByIdService(id);

    send(res, 200, true, `Timeoff type ${id} retrieved`, timeoffType);
  } catch (err) {
    next(err);
  }
};

export const createTimeoffType = async (req, res, next) => {
  try {
    const createdTimeoffType = await createTimeoffTypeService(req.body);

    send(res, 201, true, "Timeoff type created", createdTimeoffType);
  } catch (err) {
    next(err);
  }
};

export const updateTimeoffType = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedTimeoffType = await updateTimeoffTypeService(id, req.body);

    send(res, 200, true, `Timeoff type ${id} updated`, updatedTimeoffType);
  } catch (err) {
    next(err);
  }
};

export const deleteTimeoffType = async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteTimeoffTypeService(id);

    send(res, 200, true, `Timeoff type ${id} deleted`, null);
  } catch (err) {
    next(err);
  }
};
