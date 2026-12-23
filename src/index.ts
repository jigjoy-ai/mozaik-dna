import { ExpressBehaviorUseCase } from "./application/express-behavior"
import { BehaviorEvaluator } from "./application/behavior-evaluator"
import { ActivatorContract } from "./domain/activator"
import { ActivatorRegistry } from "./domain/activator-registry"
import { BehaviorContract } from "./domain/behavior"
import { BehaviorRegistry } from "./domain/behavior-registry"
import { DnaDefinition } from "./domain/dna-factory"
import { BehaviorDefinition } from "./domain/dna-behavior"
import { TranslatorContract } from "./domain/translator"
import { TranslatorRegistry } from "./domain/translator-registry"
import { InMemoryActivatorRegistry } from "@infrastructure/inmemory-activator-registry"
import { InMemoryBehaviorRegistry } from "@infrastructure/inmemory-behavior-registry"
import { InMemoryTranslatorRegistry } from "@infrastructure/inmemory-translator-registry"

export const activatorRegistry: ActivatorRegistry = new InMemoryActivatorRegistry()
export const translatorRegistry: TranslatorRegistry = new InMemoryTranslatorRegistry()
export const behaviorRegistry: BehaviorRegistry = new InMemoryBehaviorRegistry()

function Activator(options: { name: string }) {
	return function <T extends new () => ActivatorContract<any>>(
		ActivatorClass: T,
		_context: ClassDecoratorContext,
	): void {
		activatorRegistry.register(options.name, new ActivatorClass())
	}
}

function Translator(options: { name: string }) {
	return function <T extends new () => TranslatorContract<any, any>>(
		TranslatorClass: T,
		_context: ClassDecoratorContext,
	): void {
		translatorRegistry.register(options.name, new TranslatorClass())
	}
}

function Behavior(options: { name: string }) {
	return function <T extends new () => BehaviorContract<any, any>>(
		BehaviorClass: T,
		_context: ClassDecoratorContext,
	): void {
		behaviorRegistry.register(options.name, new BehaviorClass())
	}
}

const expressBehaviorUseCase = new ExpressBehaviorUseCase(
	new BehaviorEvaluator(activatorRegistry),
	activatorRegistry,
	translatorRegistry,
	behaviorRegistry,
)

/** Finds the dominant behavior that is active in this situation and performs it. */
async function expressBehavior(dna: DnaDefinition, situation: unknown) {
	return await expressBehaviorUseCase.execute(dna, situation)
}

export {
	Activator,
	ActivatorContract,
	Behavior,
	BehaviorContract,
	Translator,
	TranslatorContract,
	DnaDefinition,
	BehaviorDefinition,
	expressBehavior,
}
