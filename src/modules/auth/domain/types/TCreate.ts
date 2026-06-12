import type { TRole } from "../../../../shared/types/TRole.js";

export type TCreate = {
  email: string;
  passwordHash: string;
  role: TRole;
  active: boolean;
};
