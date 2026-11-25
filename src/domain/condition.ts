export abstract class ConditionContract<TState> {
	abstract isSatisfiedBy(state: TState): Promise<boolean> | boolean

	and(other: ConditionContract<TState>): ConditionContract<TState> {
		return new AndConditionContract(this, other)
	}

	or(other: ConditionContract<TState>): ConditionContract<TState> {
		return new OrConditionContract(this, other)
	}

	not(): ConditionContract<TState> {
		return new NotConditionContract(this)
	}
}

export class AndConditionContract<TState> extends ConditionContract<TState> {
	constructor(
		private readonly left: ConditionContract<TState>,
		private readonly right: ConditionContract<TState>,
	) {
		super()
	}

	async isSatisfiedBy(state: TState): Promise<boolean> {
		return (await this.left.isSatisfiedBy(state)) && (await this.right.isSatisfiedBy(state))
	}
}

export class OrConditionContract<TState> extends ConditionContract<TState> {
	constructor(
		private readonly left: ConditionContract<TState>,
		private readonly right: ConditionContract<TState>,
	) {
		super()
	}

	async isSatisfiedBy(state: TState): Promise<boolean> {
		return (await this.left.isSatisfiedBy(state)) || (await this.right.isSatisfiedBy(state))
	}
}

export class NotConditionContract<TState> extends ConditionContract<TState> {
	constructor(private readonly condition: ConditionContract<TState>) {
		super()
	}

	async isSatisfiedBy(state: TState): Promise<boolean> {
		return !(await this.condition.isSatisfiedBy(state))
	}
}
