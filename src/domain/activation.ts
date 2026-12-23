export abstract class ActivationContract<TSituation> {
	abstract isActivatedBy(situation: TSituation): Promise<boolean> | boolean

	and(other: ActivationContract<TSituation>): ActivationContract<TSituation> {
		return new AndActivationContract(this, other)
	}

	or(other: ActivationContract<TSituation>): ActivationContract<TSituation> {
		return new OrActivationContract(this, other)
	}

	not(): ActivationContract<TSituation> {
		return new NotActivationContract(this)
	}
}

export class AndActivationContract<TSituation> extends ActivationContract<TSituation> {
	constructor(
		private readonly left: ActivationContract<TSituation>,
		private readonly right: ActivationContract<TSituation>,
	) {
		super()
	}

	async isActivatedBy(situation: TSituation): Promise<boolean> {
		return (await this.left.isActivatedBy(situation)) && (await this.right.isActivatedBy(situation))
	}
}

export class OrActivationContract<TSituation> extends ActivationContract<TSituation> {
	constructor(
		private readonly left: ActivationContract<TSituation>,
		private readonly right: ActivationContract<TSituation>,
	) {
		super()
	}

	async isActivatedBy(situation: TSituation): Promise<boolean> {
		return (await this.left.isActivatedBy(situation)) || (await this.right.isActivatedBy(situation))
	}
}

export class NotActivationContract<TSituation> extends ActivationContract<TSituation> {
	constructor(private readonly activation: ActivationContract<TSituation>) {
		super()
	}

	async isActivatedBy(situation: TSituation): Promise<boolean> {
		return !(await this.activation.isActivatedBy(situation))
	}
}
