const themeColors = ['#1e88e5', '#00acc1', '#fc4b6c', '#7460ee', '#1d2126']

export default {
    barChart: {
        series: [{
            data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380]
        }],

        chartOptions: {
            chart: {
                width: '100%',
                height: 350
            },
            colors: themeColors,
            plotOptions: {
                bar: {
                    horizontal: true,
                },

            },

            dataLabels: {
                enabled: false
            },
            xaxis: {
                categories: ['South Korea', 'Canada', 'United Kingdom', 'Netherlands', 'Italy', 'France', 'Japan',
                    'United States', 'China', 'Germany'
                ],
                labels: {
                    style: {
                        cssClass: 'grey--text lighten-2--text fill-color',
                    }
                },
            },
            yaxis: {
                labels: {
                    style: {
                        cssClass: 'grey--text lighten-2--text fill-color',
                    }
                },
            },
            grid: {
                borderColor: 'rgba(0,0,0,0.1)'
            },
            tooltip: {
                theme: "dark"
            }
        }
    },



    pieChart: {
        series: [44, 55, 13, 43],
        chartOptions: {
            labels: ['Team A', 'Team B', 'Team C', 'Team D'],
            colors: themeColors,
            responsive: [{
                breakpoint: 480,
                options: {
                    chart: {
                        width: 200
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }]
        }
    },
}