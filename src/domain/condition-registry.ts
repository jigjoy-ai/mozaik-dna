import { ConditionContract } from "./condition"

export interface ConditionRegistry {
	get(id: string): ConditionContract<any> | undefined
	register(id: string, condition: ConditionContract<any>): void
}
