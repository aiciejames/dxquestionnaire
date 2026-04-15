<template>
    <v-card class="mb-7">
        <v-toolbar flat>
            <v-toolbar-title>Progress Per Domain</v-toolbar-title>
        </v-toolbar>
        <v-divider></v-divider>
        <div class="mt-4 pa-4">
          <vue-apex-charts
              ref="pieChart"
              type="pie"
              height="350"
              :options="apexChartData.chartOptions"
              :series="apexChartData.series"
            ></vue-apex-charts>
        </div>
    </v-card>
</template>

<script>
import VueApexCharts from "vue-apexcharts";
import apexChartData from "../data/ApexChartsData.js";
const themeColors = ['#1e88e5', '#00acc1', '#fc4b6c', '#7460ee', '#1d2126']

export default {
  name: "ApexPieCharts",
  data: () => ({
        piechart: false,
        apexChartData: {
          series: [44, 55, 13, 43, 10, 10, 10],
          chartOptions: {
              labels: [],
              // colors: themeColors,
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

        chart_data: [],
  }),
  components: {
    VueApexCharts
  },

  computed: {
    labels() {
      return this.chart_data.map((val) => { return val.name });
    },
  },

  watch: {
    labels() {
      this.setChatData();
    },
  },

  mounted() {
    this.getStatsData();
  },

  methods: {
    getStatsData() {
      this.$store.dispatch('getStatistics')
      .then((response) => {
        this.chart_data = response.data.data;
      })
      .catch((error) => {
        console.log(error);
      })
    },

    setChatData(){
      this.apexChartData.chartOptions.labels = JSON.parse(JSON.stringify(this.labels));
      this.$refs.pieChart.updateOptions({
        labels: JSON.parse(JSON.stringify(this.labels))
      });
    }
  },
  
};
</script>


