export abstract class DomainException extends Error {
  protected constructor(
    message: string,
    public readonly code: string,
  ) {
    super(message);

    // to know the name of the class that extends and fall down the exception
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = new.target.name;
  }
}
