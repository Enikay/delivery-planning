import { ALL_DAYS, type ViewDefinition, type ViewId } from "./types.js";

export class ViewRegistry {
  private readonly views = new Map<ViewId, ViewDefinition>();
  private readonly orderedIds: ViewId[] = [];

  public constructor(definitions: readonly ViewDefinition[]) {
    for (const definition of definitions) {
      this.register(definition);
    }
  }

  public register(definition: ViewDefinition): void {
    if (definition.endHour <= definition.startHour) {
      throw new RangeError(`Plage horaire invalide pour la vue "${definition.id}".`);
    }
    if (definition.days.length === 0) {
      throw new RangeError(`La vue "${definition.id}" doit exposer au moins un jour.`);
    }
    if (!this.views.has(definition.id)) {
      this.orderedIds.push(definition.id);
    }
    this.views.set(definition.id, definition);
  }

  public get(id: ViewId): ViewDefinition {
    const view = this.views.get(id);
    if (view === undefined) {
      throw new RangeError(`Vue introuvable : "${id}".`);
    }
    return view;
  }

  public getAll(): readonly ViewDefinition[] {
    const result: ViewDefinition[] = [];
    for (const id of this.orderedIds) {
      const view = this.views.get(id);
      if (view !== undefined) {
        result.push(view);
      }
    }
    return result;
  }
}

export function createDefaultViewRegistry(): ViewRegistry {
  return new ViewRegistry([
    {
      id: "week",
      label: "Hebdomadaire",
      mode: "multi-day",
      days: ALL_DAYS,
      startHour: 6,
      endHour: 30,
    },
    {
      id: "weekend",
      label: "Week-end",
      mode: "multi-day",
      days: [4, 5, 6],
      startHour: 11,
      endHour: 23,
    },
    {
      id: "day",
      label: "Journalière",
      mode: "single-day",
      days: ALL_DAYS,
      startHour: 6,
      endHour: 30,
    },
  ]);
}