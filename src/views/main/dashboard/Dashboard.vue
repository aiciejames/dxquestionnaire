<template>
  <v-container fluid class="down-top-padding">
    <BaseBreadcrumb :title="page.title" :icon="page.icon" :breadcrumbs="breadcrumbs" class="mb-0"></BaseBreadcrumb>

    <v-row>
      <v-col cols="12" class="px-0">
        <v-sheet
          rounded
          class="my-3 px-0"
          elevation="1"
          v-show="true"
        >
          <v-alert
            v-if="['rpangantihon@ched.gov.ph', 'ajranises@ched.gov.ph', 'rtudy@ched.gov.ph', 'mccondez@ched.gov.ph', 'ljuera@ched.gov.ph'].includes(_USER.email)"
            dark
            rounded
            single-line
            icon="mdi-format-list-bulleted"
            prominent
            type="success"
            color="blue-grey darken-3"
          >
            <v-row align="center">
              <v-col class="grow">
                Export the responses in <strong>.xlsx</strong> format.
              </v-col>
              <v-col class="shrink">
                <v-btn @click="exportResponses()" :loading="is_processing" :disabled="is_processing" color="green">Export <v-icon right>mdi-download</v-icon></v-btn>
              </v-col>
            </v-row>
          </v-alert>
        </v-sheet>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" class="px-0">
        <v-sheet
            rounded
            class="my-3 px-4"
            elevation="1"
          >
          <v-row>
            <v-col cols="12" md="4" lg="4">
              <v-autocomplete
                :readonly="!isSuperAdmin && userEmail != 'jdomingsil@ched.gov.ph'"
                prepend-inner-icon="mdi-magnify"
                chips
                :clearable="isSuperAdmin"
                :items="regions"
                v-model="filters.region"
                item-text="region"
                item-value="id"
                label="Filter by Region"
                @click:clear="filters.region = ''"
                :disabled="is_loading"
              ></v-autocomplete>
            </v-col>
            <v-col cols="12" md="4" lg="4">
              <v-autocomplete
                :readonly="isSUCAdmin"
                prepend-inner-icon="mdi-magnify"
                chips
                :clearable="isCHEDROAdmin || isSuperAdmin"
                multiple
                :items="institutions"
                v-model="filters.institutions"
                item-text="institution_name"
                item-value="id"
                label="Filter by Institutions"
                @click:clear="filters.institutions = []"
                :disabled="is_loading"
              ></v-autocomplete>
            </v-col>
            <v-col cols="12" md="4" lg="4">
              <v-autocomplete
                prepend-inner-icon="mdi-magnify"
                chips
                multiple
                :items="institution_types"
                v-model="filters.institution_types"
                item-text="institution_type"
                item-value="id"
                label="Filter by Institution Types"
                :disabled="is_loading"
                @click:clear="filters.institution_types = []"
              ></v-autocomplete>
            </v-col>
          </v-row>
          </v-sheet>
      </v-col>
      <v-col cols="12" class="px-0">
          <v-sheet
              v-if="!is_loading"
              rounded
              class="my-3 pa-4 d-md-flex align-center justify-center"
              elevation="1"
              color="green"
              dark
            >
            Total Number of Institutions: <v-chip label><strong>{{ items.length }}</strong></v-chip>
            <v-spacer></v-spacer>
            <v-btn
              @click="getStatsData()"
              :loading="is_loading"
              :disabled="is_loading"
            >
              Reload 
              <v-icon>mdi-refresh</v-icon>
            </v-btn>
          </v-sheet>
      </v-col>
    </v-row>


    <template v-if="is_loading">
      <v-row v-for="i in 3" :key="i">
        <v-col cols="12" sm="6" lg="3" class="mb-5">
          <v-skeleton-loader
            class="mx-auto"
            type="card"
          ></v-skeleton-loader>
        </v-col>
        <v-col cols="12" sm="6" lg="3" class="mb-5">
          <v-skeleton-loader
            class="mx-auto"
            type="card"
          ></v-skeleton-loader>
        </v-col>
        <v-col cols="12" sm="6" lg="3" class="mb-5">
          <v-skeleton-loader
            class="mx-auto"
            type="card"
          ></v-skeleton-loader>
        </v-col>
        <v-col cols="12" sm="6" lg="3" class="mb-5">
          <v-skeleton-loader
            class="mx-auto"
            type="card"
          ></v-skeleton-loader>
        </v-col>
      </v-row>
    </template>

    <template v-else>
      <v-row>
          <v-col cols="12" sm="12" lg="12" class="pa-0">
            <v-card v-for="(item, index) in items" flat class="mb-7 w-100" color="transparent" :key="index">
            <v-card-text background-color="transparent" class="pa-0">
              <v-sheet
                rounded
                class="my-3"
                elevation="1"
              >
                <v-banner
                  single-line
                  icon="mdi-town-hall"
                  color="blue-grey darken-3"
                  dark
                  rounded
                >
                <h5 class="subtitle-1">
                  {{ item.institution_name }} - {{ item.region.region }} (<span :color="item.type.toLowerCase() == 'main campus' ? 'green darken-3' : 'primary lighten-2'">{{ item.type }}</span>)
                </h5>
                </v-banner>
              </v-sheet>
  
              <v-row>
                <v-col cols="12" md="12" lg="12">
                  <ProgressCard :domains="item.domains"></ProgressCard>
                </v-col>
                <!-- <v-col cols="12" md="12" lg="12">
                  <ApexPieCharts></ApexPieCharts>
                </v-col>
                <v-col cols="12" md="12" lg="12">
                  <ApexBarCharts></ApexBarCharts>
                </v-col> -->
              </v-row>
            </v-card-text>
            </v-card>
          </v-col>
      </v-row>
    </template>

    </v-container>
</template>

<script>
import { EventBus } from '@/event_bus';

import ApexBarCharts from '../../dashboards/components/ApexBarCharts.vue';
import ApexPieCharts from '../../dashboards/components/ApexPieCharts.vue';
import ProgressCard from '../../dashboards/components/ProgressCard.vue';


export default {
  name: "Dashboard",

  data: () => ({
      breadcrumbs: [
        {
          text: "Dashboard",
          disabled: false,
          to: "#"
        },
        {
          text: "Overview",
          disabled: true
        }
      ],

      page: {
        title: "Dashboard"
      },
      items: [],

      is_processing: false,
      is_loading: false,

      filters: {
        region: '',
        institutions: [],
        institution_types: []
      }
  }),

  computed: {
    _USER(){
      return this.$store.getters.GET_USER;
    },

    userEmail(){
      return this._USER.email;
    },

    formData(){
      return this.$store.getters.GET_FORM_DATA;
    },

    institutions(){
      if(this.filters.region){
        return this.formData.institutions.filter((val) => val.region_id == this.filters.region);
      }

      return [];
    },

    institution_types(){
      if(this.formData){
        return this.formData.institution_types.filter((val) => val.institution_type != 'CHEDRO');
      }

      return [];
    },

    selectedRegion(){
      return this.filters.region;
    },

    selectedInstitutionType(){
      return this.filters.institution_types;
    },

    user_roles(){
      let user = this.$store.getters.GET_USER;
      let user_roles = [];
      if(user && user.user_roles && user.user_roles.length){
        user_roles = user.user_roles;
      }

      return user_roles;
    },

    isSuperAdmin(){
      return this.user_roles.includes('SUPER ADMIN');
    },

    isSUCAdmin(){
      return this.user_roles.includes('SUC ADMIN');
    },

    isSUCDataProvider(){
      return this.user_roles.includes('SUC DATA PROVIDER');
    },

    isCHEDROAdmin(){
      return this.user_roles.includes('CHED RO ADMIN');
    },

    regions(){
      if(this.formData && this.formData.regions){
        
        if(this.userEmail == 'jdomingsil@ched.gov.ph'){

          return this.formData.regions.filter((val) => val.id == this._USER.profile.region_id || val.region == 'BARMM');
        }

        else{
          return this.formData.regions;
        }

      }

      return [];
    }
  },

  watch: {
    filters: {
      deep: true,
      handler(newValue) {
        if(newValue.region && newValue.region != '' || newValue.institutions.length > 0 || newValue.institution_types.length > 0){
          this.getStatsData();
        }
      },
    },

    selectedRegion(){
      if(!this.isSUCAdmin){
        this.filters.institutions = [];
      }
    },

    selectedInstitutionType(values){
      if(this.filters.region && this.institutions.length > 0){
        this.filters.institutions = [];

        values.forEach(value => {
          let institutions = this.institutions.filter((val) => val.institution_type_id == value);
          institutions.forEach(item => {
            this.filters.institutions.push(item.id);
          });
        });
      }
    }
  },


  components: {
		// ApexPieCharts,
		// ApexBarCharts,
    ProgressCard
  },

  mounted() {
    this.evaluateUser();
    this.getStatsData();
  },
  

  methods: {
    exportResponses() {

      this.is_processing = true;
      this.$store.dispatch('exportResponses')
      .then((response) => {
        let date = new Date();
        this.is_processing = false;
        this.saveFile(response, `DX-Survey-Responses-Export-${date.getMonth()}-${date.getDate()}-${date.getFullYear()}_${Math.random().toString(36).slice(1, 10)}.zip`);
      })
      .catch((error) => {
        this.is_processing = false;
        if(error.response && error.response.status && error.response.status == 401){
          // EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
          this.$toast(
          'You are unauthorized to perform this action.',
          {
              type: 'error'
          });
        }
        else{
          this.$toast(
          'Something went wrong while exporting responses! Please try again later or  check your internet connection. If unsolved, contact the system administrator for support',
          {
              type: 'error',
              timeout: 9000
          });
          // EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while downloading file! Please try again later or  check your internet connection. If unsolved, contact the system administrator for support`});
        }
      })
    },

    saveFile(response, filename) {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click(); 
        link.remove();
        this.overlay = false;
        // EventBus.$emit('showAlert', { status: true, type: 'success', message: `Exported Successfully!`});
        this.$toast(
          'Responses have been exported successfully.',
          {
              type: 'success'
          });
    },

    getStatsData() {
      this.is_loading = true;
      this.$store.dispatch('getStatistics', this.filters)
      .then((response) => {
        this.is_loading = false;
        this.items = response.data.data;
      })
      .catch((error) => {
        this.is_loading = false;
        console.log(error);
      })
    },

    evaluateUser(){
      if(this.isSUCAdmin || this.isCHEDROAdmin){
        this.filters.region = this._USER.profile.region_id;
        if(this.isSUCAdmin){
          this.filters.institutions = [this._USER.profile.institution_id];
        }
      }
    }
  },
};

</script>