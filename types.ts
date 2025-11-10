
export enum SeverityLevel {
    NONE = 'None',
    MILD = 'Mild',
    MODERATE = 'Moderate',
    SEVERE = 'Severe',
    UNKNOWN = 'Unknown'
}

export interface InteractionPrediction {
    drugA: string;
    drugB: string;
    severity: SeverityLevel;
    summary: string;
    mechanism: string;
    clinicalSignificance: string;
    management: string;
}
