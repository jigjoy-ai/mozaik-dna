import { ApplyPolicyUseCase } from "./application/find-and-execute-rule"
import { RuleEvaluator } from "./application/rule-evaluator"
import { ConditionContract } from "./domain/condition"
import { ConditionRegistry } from "./domain/condition-registry"
import { CommandContract } from "./domain/command"
import { CommandRegistry } from "./domain/command-registry"
import { InputResolverContract } from "./domain/input-resolver"
import { InputResolverRegistry } from "./domain/input-resolver-registry"
import { PolicyDefinition } from "./domain/policy-factory"
import { RuleDefinition } from "./domain/rule"
import { InMemoryConditionRegistry } from "@infrastructure/inmemory-condition-registry"
import { InMemoryInputResolverRegistry } from "@infrastructure/inmemory-input-resolver-registry"
import { InMemoryCommandRegistry } from "@infrastructure/inmemory-command-registry"

export const inputResolverRegistry: InputResolverRegistry = new InMemoryInputResolverRegistry()
export const conditionRegistry: ConditionRegistry = new InMemoryConditionRegistry()
export const commandRegistry: CommandRegistry = new InMemoryCommandRegistry()

function InputResolver(options: { name: string }) {
	return function <T extends new () => InputResolverContract<unknown, unknown>>(
		ResolverClass: T,
		_context: ClassDecoratorContext,
	): void {
		inputResolverRegistry.register(options.name, new ResolverClass())
	}
}

function Condition(options: { name: string }) {
	return function <T extends new () => ConditionContract<unknown>>(
		ConditionClass: T,
		_context: ClassDecoratorContext,
	): void {
		conditionRegistry.register(options.name, new ConditionClass())
	}
}

function Command(options: { name: string }) {
	return function <T extends new () => CommandContract<unknown, unknown>>(
		CommandClass: T,
		_context: ClassDecoratorContext,
	): void {
		commandRegistry.register(options.name, new CommandClass())
	}
}

const applyPolicyUseCase = new ApplyPolicyUseCase(
	new RuleEvaluator(conditionRegistry),
	inputResolverRegistry,
	commandRegistry,
)

async function applyPolicy(policy: PolicyDefinition, input: unknown) {
	return await applyPolicyUseCase.execute(policy, input)
}

export {
	InputResolverContract,
	ConditionContract,
	CommandContract,
	applyPolicy,
	Condition,
	Command,
	InputResolver,
	PolicyDefinition,
	RuleDefinition,
}
