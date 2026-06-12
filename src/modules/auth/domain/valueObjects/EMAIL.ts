export class EMAIL {
  public constructor(private value: string) {}

  static create(value: string): EMAIL {
    if (value.trim().length === 0 || value.length > 100) {
      throw new Error("EMAIL too long");
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(value)) {
      throw new Error("invalid email format");
    }

    return new EMAIL(value.trim());
  }

  public getValue(): string {
    return this.value;
  }

  public equals(object: EMAIL): boolean {
    return this.value === object.value;
  }

  public toString(): string {
    return this.value;
  }
}
