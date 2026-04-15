<template>
  <div>
    <v-card flat class="mt-3" color="#EEF5F9">
      <!-- <v-card elevation="1">
        <v-card-text class="pa-5">
          <v-progress-linear
            striped
            v-model="infrastructures_form_progress"
            buffer-value="33"
            stream
            height="25"
          >
            <strong>{{ Math.ceil(infrastructures_form_progress) }}%</strong>
          </v-progress-linear>
        </v-card-text>
      </v-card> -->

      <v-row class="mt-5">
        <v-col lg="12" cols="12" sm="12" class="py-0">
          <router-view></router-view>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" class="d-flex">
          <template v-if="navigationButtons && navigationButtons.previous">
            <v-btn class="mt-2" :to="navigationButtons && navigationButtons.previous" v-show="navigationButtons && navigationButtons.previous" color="primary"><v-icon left>mdi-arrow-left</v-icon> Previous</v-btn>
          </template>
          <!-- <template v-else>
            <v-btn class="mt-2" @click="proceedToPreviousSection(0)" color="primary"><v-icon left>mdi-arrow-left</v-icon>Return to 1. LEADERSHIP AND GOVERNANCE</v-btn>
          </template> -->
          <v-spacer></v-spacer>

          <v-spacer></v-spacer>
          <template v-if="navigationButtons && navigationButtons.next">
            <v-btn class="mt-2" @click="validateForm(navigationButtons.next)" v-show="navigationButtons && navigationButtons.next" color="primary">Next <v-icon right>mdi-arrow-right</v-icon></v-btn>
          </template>
          <!-- <template v-else>
            <v-btn class="mt-2" @click="submitDomain('Infrastructures')" color="primary"> Save <v-icon right>mdi-content-save-check</v-icon></v-btn>
          </template> -->
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
export default {
  name: 'InfrastructuresMain',

  data() {
    return {
      infrastructures_form_progress: 5,
    };
  },

  mounted() {
    
  },

  methods: {
    proceedToNextSection(section){
      EventBus.$emit('proceedToNextSection', section);
    },

    proceedToPreviousSection(section){
      EventBus.$emit('proceedToPreviousSection', section);
    },
    
    validateForm(val){
      EventBus.$emit('validateForm', val);
    },
    
    submitDomain(val){
      EventBus.$emit('submitDomain', val);
    }
  },

  computed: {
    navigationButtons() {
      return this.$store.getters.getNavigationButtons.section_2;
    },
  
  },
  
};
</script>

<style lang="scss" scoped>

</style>