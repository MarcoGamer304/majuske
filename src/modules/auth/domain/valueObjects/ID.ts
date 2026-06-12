export class ID {
  public constructor(private value: number) {}

  static create(value: number): ID {
    if (!value) {
      throw new Error("id cannot be empty");
    }

    return new ID(value);
  }

  public getValue(): number {
    return this.value;
  }

  public equals(object: ID): boolean {
    return this.value === object.value;
  }

  public toString(): number {
    return this.value;
  }
}
