export interface UserProps {
  id: string;
  email: string;
  username: string;
  passwordHash: string;
  failedAttempts: number;
  lockedUntil: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  constructor(private readonly props: UserProps) {}

  get id(): string { return this.props.id; }
  get email(): string { return this.props.email; }
  get username(): string { return this.props.username; }
  get passwordHash(): string { return this.props.passwordHash; }
  get failedAttempts(): number { return this.props.failedAttempts; }
  get lockedUntil(): Date | null { return this.props.lockedUntil; }
  get createdAt(): Date { return this.props.createdAt; }
  get updatedAt(): Date { return this.props.updatedAt; }

  public isLocked(): boolean {
    if (!this.props.lockedUntil) return false;
    return this.props.lockedUntil > new Date();
  }

  public recordFailedAttempt(): User {
    const newAttempts = this.props.failedAttempts + 1;
    const lockedUntil = newAttempts >= 5
      ? new Date(Date.now() + 15 * 60 * 1000)
      : this.props.lockedUntil;

    return new User({
      ...this.props,
      failedAttempts: newAttempts,
      lockedUntil,
      updatedAt: new Date(),
    });
  }

  public recordSuccessfulLogin(): User {
    return new User({
      ...this.props,
      failedAttempts: 0,
      lockedUntil: null,
      updatedAt: new Date(),
    });
  }

  public toJSON() {
    const { passwordHash, failedAttempts, lockedUntil, ...publicProps } = this.props;
    return publicProps;
  }
}
