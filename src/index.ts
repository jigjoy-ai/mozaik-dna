import { ExpressGeneUseCase } from "./application/express-gene"
import { GeneEvaluator } from "./application/gene-evaluator"
import { ActivationContract } from "./domain/activation"
import { ActivationRegistry } from "./domain/activation-registry"
import { BehaviorContract } from "./domain/behavior"
import { BehaviorRegistry } from "./domain/behavior-registry"
import { DnaDefinition } from "./domain/dna-factory"
import { GeneDefinition } from "./domain/gene"
import { TranslationContract } from "./domain/translation"
import { TranslationRegistry } from "./domain/translation-registry"
import { InMemoryActivationRegistry } from "@infrastructure/inmemory-activation-registry"
import { InMemoryBehaviorRegistry } from "@infrastructure/inmemory-behavior-registry"
import { InMemoryTranslationRegistry } from "@infrastructure/inmemory-translation-registry"

export const activationRegistry: ActivationRegistry = new InMemoryActivationRegistry()
export const translationRegistry: TranslationRegistry = new InMemoryTranslationRegistry()
export const behaviorRegistry: BehaviorRegistry = new InMemoryBehaviorRegistry()

function Activation(options: { name: string }) {
	return function <T extends new () => ActivationContract<any>>(
		ActivationClass: T,
		_context: ClassDecoratorContext,
	): void {
		activationRegistry.register(options.name, new ActivationClass())
	}
}

function Translation(options: { name: string }) {
	return function <T extends new () => TranslationContract<any, any>>(
		TranslationClass: T,
		_context: ClassDecoratorContext,
	): void {
		translationRegistry.register(options.name, new TranslationClass())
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

const expressGeneUseCase = new ExpressGeneUseCase(
	new GeneEvaluator(activationRegistry),
	activationRegistry,
	translationRegistry,
	behaviorRegistry,
)

/** Finds the dominant gene that is active in this situation and performs its behavior. */
async function expressGene(dna: DnaDefinition, situation: unknown) {
	return await expressGeneUseCase.execute(dna, situation)
}

export {
	Activation,
	ActivationContract,
	Behavior,
	BehaviorContract,
	Translation,
	TranslationContract,
	DnaDefinition,
	GeneDefinition,
	expressGene,
}
