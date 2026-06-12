import type { TRole } from "../../../../shared/types/TRole.js";
import type { ID } from "../valueObjects/ID.js";
import type { EMAIL } from "../valueObjects/EMAIL.js";

export type TUser = {
  id: ID;
  email: EMAIL;
  passwordHash: string;
  role: TRole;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
};
