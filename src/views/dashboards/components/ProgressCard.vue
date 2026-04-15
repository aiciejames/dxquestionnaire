<template>
  <v-row>
    <!-- :lg="item.name == '6. SUSTAINABILITY AND RESILIENCY OF OPERATIONS' ? 6 : 3" -->
    <v-col v-for="(item, index) in domains" cols="12" sm="6" lg="3" class="py-0" :key="index">
      <v-card class="mb-7" elevation="2">
        <v-card-text class="pa-5">
          <h2 class="font-weight-regular">{{ item.percentage }}%</h2>
          <h6 class="body-2 mb-1 blue-grey--text text--lighten-2 font-weight-light">{{ item.name }}</h6>
          <v-progress-linear rounded v-model="item.percentage" :color="item.color" class="mt-2"></v-progress-linear>
        </v-card-text>
      </v-card>
    </v-col>
    <!-- <v-col cols="12" sm="6" lg="3" class="py-0">
      <v-card class="mb-7" elevation="2">
        <v-card-text class="pa-5">
          <h2 class="font-weight-regular">40%</h2>
          <h6 class="body-2 mb-1 blue-grey--text text--lighten-2 font-weight-light">Pending Product</h6>
          <v-progress-linear rounded v-model="prg2" color="info" class="mt-2"></v-progress-linear>
        </v-card-text>
      </v-card>
    </v-col>
    <v-col cols="12" sm="6" lg="3" class="py-0">
      <v-card class="mb-7" elevation="2">
        <v-card-text class="pa-5">
          <h2 class="font-weight-regular">56%</h2>
          <h6 class="body-2 mb-1 blue-grey--text text--lighten-2 font-weight-light">Product A</h6>
          <v-progress-linear rounded v-model="prg3" color="error" class="mt-2"></v-progress-linear>
        </v-card-text>
      </v-card>
    </v-col>
    <v-col cols="12" sm="6" lg="3" class="py-0">
      <v-card class="mb-7" elevation="2">
        <v-card-text class="pa-5">
          <h2 class="font-weight-regular">28%</h2>
          <h6 class="body-2 mb-1 blue-grey--text text--lighten-2 font-weight-light">Product B</h6>
          <v-progress-linear rounded v-model="prg4" color="black" class="mt-2"></v-progress-linear>
        </v-card-text>
      </v-card>
    </v-col> -->
  </v-row>
</template>

<script>
export default {
  name: "ProgressCard",
  data: () => ({
    prg1: 86,
    prg2: 40,
    prg3: 56,
    prg4: 26,

    chart_labels: [],
  }),

  props: [
    'domains'
  ],

  computed: {
    labels() {
      return this.domains.map((val) => { return val.name });
    },
  },

  watch: {
    labels() {
      this.setChatData();
    },
  },

  methods: {
    setChatData(){
      this.chart_labels = JSON.parse(JSON.stringify(this.labels));
    }
  },
};
</script>