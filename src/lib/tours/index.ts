import type { Tour } from "@/lib/types";
import { docCoach } from "./doc-coach";
import { scanValidator } from "./scan-validator";
import { enterpriseSearch } from "./enterprise-search";
import { reconciliation } from "./reconciliation";
import { treatmentEstimator } from "./treatment-estimator";
import { npcCoach } from "./npc-coach";
import { coworkDashboard } from "./cowork-dashboard";
import { patientAssessment } from "./patient-assessment";
import { marketingWarehouse } from "./marketing-warehouse";

export const TOURS: Tour[] = [
  docCoach,
  scanValidator,
  enterpriseSearch,
  reconciliation,
  treatmentEstimator,
  npcCoach,
  coworkDashboard,
  patientAssessment,
  marketingWarehouse,
];
