

export const modelsData = [
    {
        id: 1,
        name: 'Models',
        children: [
            {
                id: 2,
                name: 'Data warehouse',
                children: [
                    {
                        id: 3,
                        name: 'Report samples',
                    },
                    {
                        id: 4,
                        name: 'Sales performance',
                    }
                ]
            },
            {
                id: 5,
                name: 'Statistics',
                children: [
                    {
                        id: 6,
                        name: 'User Analytics',
                        icon: '👥',
                        children: [
                            {
                                id: 7,
                                name: 'Daily Reports',
                            },
                            {
                                id: 8,
                                name: 'Monthly Reports',
                            },
                            {
                                id: 9,
                                name: 'Yearly Summary',
                                children: [
                                    {
                                        id: 10,
                                        name: '2023 Analysis',
                                    },
                                    {
                                        id: 11,
                                        name: '2024 Forecast',
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: 12,
                        name: 'Performance Metrics',
                    }
                ]
            }
        ]
    },
    {
        id: 13,
        name: 'Settings',
        icon: '⚙️',
        children: [
            {
                id: 14,
                name: 'User Preferences',
                icon: '👤'
            },
            {
                id: 15,
                name: 'System Configuration',
                icon: '🔧',
                children: [
                    {
                        id: 16,
                        name: 'Database Settings',
                        icon: '💾'
                    },
                    {
                        id: 17,
                        name: 'API Configuration',
                        icon: '🔌'
                    }
                ]
            }
        ]
    }
]