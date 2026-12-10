import type { IntensityDefinition } from "./types.js";

export class IntensityScale {
  private readonly definitions: readonly IntensityDefinition[];

  public constructor(labels: readonly string[]) {
    if (labels.length === 0) {
      throw new RangeError("L'échelle d'intensité doit contenir au moins un niveau.");
    }
    this.definitions = labels.map((label, index) => ({ index, label }));
  }

  public get count(): number {
    return this.definitions.length;
  }

  public getAll(): readonly IntensityDefinition[] {
    return this.definitions;
  }

  public getLabel(level: number): string {
    const definition = this.definitions[level];
    if (definition === undefined) {
      throw new RangeError(`Niveau d'intensité hors bornes : ${level}`);
    }
    return definition.label;
  }

  public isValidLevel(level: number): boolean {
    return Number.isInteger(level) && level >= 0 && level < this.definitions.length;
  }
}

export function createDefaultIntensityScale(): IntensityScale {
  return new IntensityScale([
    "Creux",
    "Moyen",
    "Moyen+",
    "Plein",
    "Plein+",
    "Plein++",
  ]);
}