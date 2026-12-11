import type { RegistryEntry } from "./types";
import { homeRegistry } from "./home";
import { companyRegistry } from "./company";
import { projectsRegistry } from "./projects";
import { faqRegistry } from "./faq";
import { blogRegistry } from "./blog";
import { contactRegistry } from "./contact";
import { calculatorRegistry } from "./calculator";
import { showroomsRegistry } from "./showrooms";
import { collectionsRegistry } from "./collections";
import { globalRegistry } from "./global";
import { formsRegistry } from "./forms";
import { repeaterDefaults } from "./repeaters";

export { repeaterDefaults };
export const registry: RegistryEntry[] = [homeRegistry, companyRegistry, projectsRegistry, faqRegistry, blogRegistry, contactRegistry, calculatorRegistry, showroomsRegistry, collectionsRegistry, globalRegistry, formsRegistry].flat();
export const registryByKey = new Map(registry.map((entry) => [entry.key, entry]));
export function getDefault(key: string) { return registryByKey.get(key)?.defaultValue; }
