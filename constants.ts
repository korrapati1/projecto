import type { Flock, InventoryItem, HealthLog, PlannerData } from './types';

export const initialFlocks: Flock[] = [
    { id: 'FL001', name: 'Batch A', breed: 'BV 380', birdCount: 498, acquisitionDate: '2023-01-15', ageAtAcquisition: 18 },
    { id: 'FL002', name: 'Batch B', breed: 'Lohmann Brown', birdCount: 500, acquisitionDate: '2023-06-20', ageAtAcquisition: 18 },
    { id: 'FL003', name: 'New Pullets', breed: 'Isa Brown', birdCount: 520, acquisitionDate: '2024-03-10', ageAtAcquisition: 18 },
];

export const initialInventory: InventoryItem[] = [
    { id: 'INV001', name: 'Layer Mash', category: 'Feed', quantity: 2500, unit: 'kg', lastUpdated: new Date().toISOString(), lowStockThreshold: 500 },
    { id: 'INV002', name: 'Shell Grit', category: 'Feed', quantity: 450, unit: 'kg', lastUpdated: new Date().toISOString(), lowStockThreshold: 100 },
    { id: 'INV003', name: 'Lasota Vaccine', category: 'Medicine', quantity: 10, unit: 'units', lastUpdated: new Date().toISOString() },
    { id: 'INV004', name: 'Dewormer', category: 'Medicine', quantity: 5, unit: 'liters', lastUpdated: new Date().toISOString() },
    { id: 'INV005', name: 'Vitamin & Mineral Mix', category: 'Supplements', quantity: 15, unit: 'kg', lastUpdated: new Date().toISOString() },
];

export const initialHealthLogs: HealthLog[] = [
    { id: 1, date: '2024-05-01', flockId: 'FL001', eventType: 'Vaccination', details: 'Booster dose for Newcastle Disease.' },
    { id: 2, date: '2024-05-15', flockId: 'FL002', eventType: 'Treatment', details: 'Administered vitamins in water for heat stress.' },
    { id: 3, date: '2024-06-05', flockId: 'FL003', eventType: 'Vaccination', details: 'Initial F-strain vaccine.' },
];

export const initialPlannerData: PlannerData = [
    {
        id: 'phase0',
        title: 'Phase 0: Shed Preparation',
        description: 'Before Day 1',
        tasks: [
            { id: 'p0t1', task: 'Clean shed', details: 'Remove litter, dust, cobwebs' },
            { id: 'p0t2', task: 'Wash & disinfect', details: 'Use detergent + disinfectant (e.g., Virkon)' },
            { id: 'p0t3', task: 'Fumigate', details: 'Formalin + KMnO₄ (optional)' },
            { id: 'p0t4', task: 'Rest period', details: 'Leave shed empty for 10–14 days' },
            { id: 'p0t5', task: 'Equipment check', details: 'Feeders, drinkers, brooder guards, lighting' },
            { id: 'p0t6', task: 'Supplies', details: 'Starter feed, vaccines, vitamins, litter material' },
        ],
    },
    {
        id: 'phase1',
        title: 'Phase 1: Brooding',
        description: 'Day 1–21',
        schedule: [
            { id: 'p1s1', dayOrWeek: '1', task: 'Place chicks, warm shed', feed: 'Starter mash', vaccinesOrSupplements: 'Marek’s (SC), Vitamins + probiotics' },
            { id: 'p1s2', dayOrWeek: '2–3', task: 'Monitor temperature, feed, water', feed: 'Starter mash', vaccinesOrSupplements: 'Vitamins + electrolytes' },
            { id: 'p1s3', dayOrWeek: '5–7', task: 'Eye drop vaccine', feed: 'Starter mash', vaccinesOrSupplements: 'B1 (Newcastle)' },
            { id: 'p1s4', dayOrWeek: '14', task: 'Oral vaccine', feed: 'Starter mash', vaccinesOrSupplements: 'IBD (Gumboro)' },
            { id: 'p1s5', dayOrWeek: '16–18', task: 'Oral vaccine', feed: 'Starter mash', vaccinesOrSupplements: 'Lasota (ND)' },
        ],
        feedFormula: {
            id: 'p1f1',
            title: 'Starter Feed Formula (0–4 weeks)',
            ingredients: [
                { id: 'p1f1i1', name: 'Maize', percentage: '50%' },
                { id: 'p1f1i2', name: 'Soybean meal', percentage: '25%' },
                { id: 'p1f1i3', name: 'Rice bran', percentage: '10%' },
                { id: 'p1f1i4', name: 'Fish meal', percentage: '8%' },
                { id: 'p1f1i5', name: 'DCP', percentage: '2%' },
                { id: 'p1f1i6', name: 'Salt', percentage: '0.5%' },
                { id: 'p1f1i7', name: 'Vitamin-mineral premix', percentage: '1%' },
            ],
            notes: 'Toxin binder, coccidiostat: as per vet advice',
        },
    },
    {
        id: 'phase2',
        title: 'Phase 2: Growing',
        description: 'Week 4–18',
        schedule: [
            { id: 'p2s1', dayOrWeek: '4', task: 'Weight check', feed: 'Grower mash', vaccinesOrSupplements: 'IBD booster' },
            { id: 'p2s2', dayOrWeek: '6', task: 'Deworming, Fowl Pox', feed: 'Grower mash', vaccinesOrSupplements: 'Wing stab' },
            { id: 'p2s3', dayOrWeek: '8', task: 'Coryza vaccine', feed: 'Grower mash', vaccinesOrSupplements: 'Subcutaneous' },
            { id: 'p2s4', dayOrWeek: '10', task: 'Debeaking (if needed)', feed: 'Grower mash', vaccinesOrSupplements: 'Vitamins' },
            { id: 'p2s5', dayOrWeek: '12', task: 'ND R2B vaccine', feed: 'Grower mash', vaccinesOrSupplements: 'Injection' },
            { id: 'p2s6', dayOrWeek: '16', task: 'IB + EDS vaccine', feed: 'Grower mash', vaccinesOrSupplements: 'Injection' },
        ],
        feedFormula: {
            id: 'p2f1',
            title: 'Grower Feed Formula (5–18 weeks)',
            ingredients: [
                { id: 'p2f1i1', name: 'Maize', percentage: '45%' },
                { id: 'p2f1i2', name: 'Soybean meal', percentage: '20%' },
                { id: 'p2f1i3', name: 'Rice bran', percentage: '15%' },
                { id: 'p2f1i4', name: 'Fish meal', percentage: '5%' },
                { id: 'p2f1i5', name: 'DCP', percentage: '2%' },
                { id: 'p2f1i6', name: 'Lime powder', percentage: '1%' },
                { id: 'p2f1i7', name: 'Salt', percentage: '0.5%' },
                { id: 'p2f1i8', name: 'Vitamin-mineral premix', percentage: '1%' },
            ],
            notes: 'Toxin binder: as per vet advice',
        },
    },
    {
        id: 'phase3',
        title: 'Phase 3: Laying',
        description: 'Week 18–72+',
        schedule: [
            { id: 'p3s1', dayOrWeek: '18', task: 'Start layer feed', feed: 'Layer mash', vaccinesOrSupplements: 'Calcium, vitamins' },
            { id: 'p3s2', dayOrWeek: '20', task: 'Egg production begins', feed: 'Layer mash', vaccinesOrSupplements: 'Shell grit, DCP' },
            { id: 'p3s3', dayOrWeek: '28–32', task: 'Peak production', feed: 'Layer mash', vaccinesOrSupplements: 'Liver tonic, electrolytes' },
            { id: 'p3s4', dayOrWeek: 'Monthly', task: 'Deworming, health check', feed: 'Layer mash', vaccinesOrSupplements: 'Multivitamins' },
        ],
        feedFormula: {
            id: 'p3f1',
            title: 'Layer Feed Formula (18+ weeks)',
            ingredients: [
                { id: 'p3f1i1', name: 'Maize', percentage: '45%' },
                { id: 'p3f1i2', name: 'Soybean meal', percentage: '18%' },
                { id: 'p3f1i3', name: 'Rice bran', percentage: '10%' },
                { id: 'p3f1i4', name: 'Fish meal', percentage: '5%' },
                { id: 'p3f1i5', name: 'Lime powder', percentage: '7%' },
                { id: 'p3f1i6', name: 'DCP', percentage: '2%' },
                { id: 'p3f1i7', name: 'Salt', percentage: '0.5%' },
                { id: 'p3f1i8', name: 'Vitamin-mineral premix', percentage: '1%' },
            ],
            notes: 'Toxin binder: as per vet advice',
        },
    },
    {
        id: 'phase4',
        title: 'Phase 4: End of Cycle',
        description: 'Week 72–100+',
        tasks: [
            { id: 'p4t1', task: 'Monitor egg drop', details: '<65% production = culling point' },
            { id: 'p4t2', task: 'Cull spent hens', details: 'Sell or process' },
            { id: 'p4t3', task: 'Deep clean shed', details: 'Repeat Phase 0' },
            { id: 'p4t4', task: 'Rest shed', details: '2 weeks before new batch' },
        ],
    },
];
