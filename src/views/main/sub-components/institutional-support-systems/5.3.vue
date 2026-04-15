<template>
  <div>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay||isClosed">
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have the following source/s of funding for the development and management of the Institutional Support Systems? Check all that apply.
        </p>
        <v-checkbox
          v-model="selected"
          label="GAA"
          value="GAA"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Institution Income"
          value="Institution Income"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="CHED Grant"
          value="CHED Grant"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Donations"
          value="Donations"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Sponsorships"
          value="Sponsorships"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Partnership through MOA"
          value="Partnership through MOA"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Other Grants"
          value="Other Grants"
          hide-details
        ></v-checkbox>
        <v-card-text class="pl-8" v-if="selected.includes('Other Grants')">
          <div class="d-flex align-center mt-2"
          v-for="(other, index) in other_grants"
              :key="index"
          >
            <ValidationProvider v-slot="{ errors }" :name="`Other grant field no. ${index+1}`" :rules="selected.includes('Other Grants') ? 'required' : ''" class="w-100">
              <v-text-field
                :error-messages="errors"
                v-model="other.other_grant"
                hide-details="auto"
                outlined
                dense
                label="Please specify"
              >

              </v-text-field>
            </ValidationProvider>
            <template v-if="index > 0 || other_grants.length > 1">
              <v-btn :disabled="isClosed" color="error" class="ml-2" @click="removeGrant(index)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
            </template>
            <template v-if="index == other_grants.length - 1">
              <v-btn :disabled="isClosed" color="success" class="ml-2" @click="addMoreGrant()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
            </template>
          </div>
        </v-card-text>
        <v-checkbox
          v-model="selected"
          label="Other Fund Sources"
          value="Other Fund Sources"
          hide-details
        ></v-checkbox>

        <v-card-text class="pl-8" v-if="selected.includes('Other Fund Sources')">
          <div class="d-flex align-center mt-2"
          v-for="(other, index) in other_fund_sources"
              :key="index"
          >
          <ValidationProvider v-slot="{ errors }" :name="`Other fund source field no. ${index+1}`" :rules="selected.includes('Other Fund Sources') ? 'required' : ''" class="w-100">
            <v-text-field
              :error-messages="errors"
              v-model="other.other_fund_source"
              hide-details="auto"
              outlined
              dense
              label="Please specify"
            >

            </v-text-field>
          </ValidationProvider>
            <template v-if="index > 0 || other_fund_sources.length > 1">
              <v-btn :disabled="isClosed" color="error" class="ml-2" @click="removeFundSource(index)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
            </template>
            <template v-if="index == other_fund_sources.length - 1">
              <v-btn :disabled="isClosed" color="success" class="ml-2" @click="addMoreFundSource()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
            </template>
          </div>
        </v-card-text>
      </v-card-text>
    </v-card>
    </v-form>
    </ValidationObserver>
    <v-overlay
      :value="overlay"
      >
      <v-progress-circular
        indeterminate
        size="64"
      ></v-progress-circular>
    </v-overlay>

    <!-- Confirmation Dialog -->
    <v-dialog v-model="confirmation_dialog.show" max-width="650" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="py-4 pt-6">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="pb-5 px-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="confirmation_dialog.show = false" text>Cancel</v-btn>
          <v-btn color="primary" @click="removeConfirmed()">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->

    <!-- Error Dialog -->
    <v-dialog v-model="dialog_validation" max-width="650" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="py-4 pt-6">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="pb-5 px-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="dialog_validation = false" text>Okay</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Error Dialog Ends -->

    <!-- Confirmation Dialog -->
    <v-dialog v-model="dialog_change" max-width="650" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="py-4 pt-6">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="pb-5 px-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="cancelChange()" text>Cancel</v-btn>
          <v-btn color="primary" @click="changeConfirmed()">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->

  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
var _ = require('lodash');
import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";

setInteractionMode('eager')

extend('required', {
  ...required,
  message: '{_field_} is required',
})


export default {
  name: 'Question_5_3',

  data() {
    return {
      column: null,
      title: '5.3 Sources of Funding',
      subtitle: 'Our institution has the following source/s of funding for the development and management of the Institutional Support Systems. Check all that apply.',

      previous: '/client/survey/form/section_5/2',
      next: '/client/survey/form/section_5/4',

      year_picker_menu: false,
      year_picker: null,
      form: {
        year_developed: '',
      },

      selected: [],

      other_grants: [
        {
          id: '',
          other_grant: ''
        }
      ],
      other_fund_sources: [
        {
          id: '',
          other_fund_source: ''
        }
      ],

      overlay: false,
      to_be_changed: null,
      q: 'q_3',

      /** Confirmation Dialog */
      confirmation_dialog: {
        icon: 'mdi-alert-circle',
        show: false,
        message: '',
        title: 'Confirmation',
        action: null,
        color: 'primary'
      },
      /** Confirmation Dialog Ends */

      dialog_validation: false,
      dialog_change: false,
    };
  },

  computed: {
    FORM_DATA(){
      return this.$store.getters.GET_FORM_DATA;
    },
    isClosed(){
      if(this.FORM_DATA && this.FORM_DATA.form_status && !this.FORM_DATA.form_status.status){
        return true;
      }

      return false;
    },
  
  },


  watch: {
    selected(values) {
      if(!values.includes('Other Grants') && (this.other_grants[0].other_grant && this.other_grants[0].other_grant.length != '')){
        this.to_be_changed = 'other_grants';
        this.showChangeConfirmation();
      }
      

      if(!values.includes('Other Fund Sources') && (this.other_fund_sources[0].other_fund_source && this.other_fund_sources[0].other_fund_source.length != '')){
        this.to_be_changed = 'other_fund_sources';
        this.showChangeConfirmation();
      }
      // this.saveReponse_5(true);
    },

    // others: {
    //   deep: true,
    //   handler() {
    //     this.saveOthers();
    //   },
    // },
  },

  
  beforeDestroy() {
    EventBus.$off('validateForm');
  },


  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },


  created() {
    this.getResponse_5();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 5 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },400),


    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);

        // try {   
        //   if(this.formIsValid()){
        //     this.$refs.formObserver.validate().then((res) => {
        //       if(res){
        //         this.saveReponse_5(true)
        //         .then(() => {
        //           this.$router.push(val);
        //         })
        //       }
        //     })
        //   } 
        //   else{
        //     this.confirmation_dialog.title = 'Field(s) are required'
        //     this.dialog_validation = true;
        //     this.confirmation_dialog.color = 'red';
        //     this.confirmation_dialog.message = `Kindly choose at least one item.`;
        //   }   
        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },


    formIsValid(){  
      if(this.selected.length > 0){
        return true;
      }

      return false;
    },

    
    showChangeConfirmation(){
      if(this.to_be_changed == 'other_grants'){
        this.confirmation_dialog.message = `You are about to uncheck the <strong>Other Grants</strong> item. This will remove your previous inputs. Do you want to proceed?`;
      }
      else if(this.to_be_changed == 'other_fund_sources'){
        this.confirmation_dialog.message = `You are about to uncheck the <strong>Other Fund Sources</strong> item. This will remove your previous inputs. Do you want to proceed?`;
      }
      this.confirmation_dialog.title = 'Confirmation'
      this.dialog_change = true;
      this.confirmation_dialog.color = 'red';
    },

    changeConfirmed(){
      if(this.to_be_changed == 'other_grants'){
        this.other_grants = [
          {
            id: '',
            other_grant: ''
          }
        ];
      
      }else if(this.to_be_changed == 'other_fund_sources'){
        this.other_fund_sources = [
          {
            id: '',
            other_fund_source: ''
          }
        ];
      }
      
      this.dialog_change = false;
    },


    cancelChange(){
      if(this.to_be_changed == 'other_grants'){
        this.selected.push('Other Grants');
      
      }else if(this.to_be_changed == 'other_fund_sources'){
        this.selected.push('Other Fund Sources');
      }
      this.dialog_change = false;
    },



    addMoreGrant(){
      this.other_grants.push({ id: '', other_grant: ''})
    },

    removeGrant(index){
      this.other_grants.splice(index, 1);
    },

    addMoreFundSource(){
      this.other_fund_sources.push({ id: '', other_fund_source: ''})
    },

    removeFundSource(index){
      this.other_fund_sources.splice(index, 1);
    },

    formatResponse(values){
      try {
        values.forEach(item => {
          this.selected.push(item.answer);
        });

        let other_grants = values.find((val) => val.question_id == 89);
        let other_fund_sources = values.find((val) => val.question_id == 90);

        if(other_grants && other_grants.other_grants.length > 0){
          this.other_grants = other_grants.other_grants.map((val) => { return { id: val.id, other_grant: val.other } });
        }

        if(other_fund_sources && other_fund_sources.other_fund_sources.length > 0){
          this.other_fund_sources = other_fund_sources.other_fund_sources.map((val) => { return { id: val.id, other_fund_source: val.other } });
        }
      } catch (error) {
        console.log(error);
      }
    },

    getResponse_5(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_5', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.responses);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_5(showLoading = false){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_5', { selected: this.selected, other_grants: this.other_grants, other_fund_sources: this.other_fund_sources, q: this.q })
        .then((response) => {
          this.overlay = false;
          resolve(response);
        })
        .catch((error) => {
          this.overlay = false;
          EventBus.$emit('showAlert', { status: true, type: 'error', message: `An error occured while saving your response! Please try again later`});
          reject(error);
        })
      })
    }
  },
};
</script>

<style lang="scss" scoped>
  thead > tr > th{
    border: 1px solid grey !important;
  }
</style>