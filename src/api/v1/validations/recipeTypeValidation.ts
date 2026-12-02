import Joi from "joi";
import { requiredString } from "./validationHelper";

export const recipeTypeSchema = Joi.object({
  id: Joi.string().optional(),
  name: requiredString("name"),
  updatedAt: Joi.date().optional(),
  createdAt: Joi.date().optional(),
});
