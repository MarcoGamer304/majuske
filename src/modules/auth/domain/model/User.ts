import type { TRole } from "../../../../shared/types/TRole.js";
import type { TUser } from "../types/TUser.js";
import type { EMAIL } from "../valueObjects/EMAIL.js";
import type { ID } from "../valueObjects/ID.js";

export class User {
  public readonly id: ID;
  public email: EMAIL;
  public passwordHash: string;
  public role: TRole;
  public active: boolean;

  public createdAt: Date;
  public updatedAt: Date;

  constructor(props: TUser) {
    this.id = props.id;
    this.email = props.email;
    this.passwordHash = props.passwordHash;
    this.role = props.role;
    this.active = props.active;

    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  equals(object: User) {
    return this === object;
  }

  toJSON() {
    return {
      id: this.id.getValue(),
      email: this.email.getValue(),
      passwordHash: this.passwordHash,
      role: this.role,
      active: this.active,
    };
  }
}
