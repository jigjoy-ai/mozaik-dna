export abstract class ActivatorContract<TSituation> {
	abstract isSatisfiedBy(situation: TSituation): Promise<boolean> | boolean

	and(other: ActivatorContract<TSituation>): ActivatorContract<TSituation> {
		return new AndActivatorContract(this, other)
	}

	or(other: ActivatorContract<TSituation>): ActivatorContract<TSituation> {
		return new OrActivatorContract(this, other)
	}

	not(): ActivatorContract<TSituation> {
		return new NotActivatorContract(this)
	}
}

export class AndActivatorContract<TSituation> extends ActivatorContract<TSituation> {
	constructor(
		private readonly left: ActivatorContract<TSituation>,
		private readonly right: ActivatorContract<TSituation>,
	) {
		super()
	}

	async isSatisfiedBy(situation: TSituation): Promise<boolean> {
		return (await this.left.isSatisfiedBy(situation)) && (await this.right.isSatisfiedBy(situation))
	}
}

export class OrActivatorContract<TSituation> extends ActivatorContract<TSituation> {
	constructor(
		private readonly left: ActivatorContract<TSituation>,
		private readonly right: ActivatorContract<TSituation>,
	) {
		super()
	}

	async isSatisfiedBy(situation: TSituation): Promise<boolean> {
		return (await this.left.isSatisfiedBy(situation)) || (await this.right.isSatisfiedBy(situation))
	}
}

export class NotActivatorContract<TSituation> extends ActivatorContract<TSituation> {
	constructor(private readonly activator: ActivatorContract<TSituation>) {
		super()
	}

	async isSatisfiedBy(situation: TSituation): Promise<boolean> {
		return !(await this.activator.isSatisfiedBy(situation))
	}
}
