import type { TRole } from "../../../../shared/types/TRole.js";

export type TUserResponse = {
  email: string;
  role: TRole;
  active: boolean;
};
