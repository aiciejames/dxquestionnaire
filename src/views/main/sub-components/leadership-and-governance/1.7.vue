<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-form :disabled="isClosed">
      <v-card-text>
        <p class="subtitle-1">
          Which of the following <strong>IT-Related</strong> Quality Management Systems your institution has guidelines for accreditation? Check all that apply.
        </p>

        <v-card-text class="pa-0 pb-3">
            <v-checkbox
              v-model="selected"
              label="ISO 27001: Information Security Management Systems"
              value="ISO 27001: Information Security Management Systems"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="selected"
              label="ISO/IEC 20000-1: Information Technology - Service Management"
              value="ISO/IEC 20000-1: Information Technology - Service Management"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="selected"
              label="ISO 27005: Information Security Risk Management"
              value="ISO 27005: Information Security Risk Management"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="selected"
              label="ISO 22301: Business Continuity Management System"
              value="ISO 22301: Business Continuity Management System"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="selected"
              label="ISO 38500: Information technology — Governance of IT for the organization"
              value="ISO 38500: Information technology — Governance of IT for the organization"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="selected"
              label="ISO 21001: Management Systems for Educational Organizations among others."
              value="ISO 21001: Management Systems for Educational Organizations among others."
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="selected"
              label="None"
              value="None"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="selected"
              label="Others"
              value="Others"
              hide-details
            ></v-checkbox>
            <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
            <v-form ref="form" @submit.prevent="handleSubmit(saveForm)">
              <v-card-text class="pl-8" v-if="selected.includes('Others')">
                <div class="d-flex align-top mt-2 w-100"
                    v-for="(other, index) in others"
                    :key="index"
                >
                  <ValidationProvider v-slot="{ errors }" name="This field" :rules="selected.includes('Others') ? 'required' : ''" class="w-100">
                  <v-text-field
                    :error-messages="errors"
                    v-model="other.other"
                    outlined
                    dense
                    label="Please specify"
                  >
                  </v-text-field>
                  </ValidationProvider>

                  <template v-if="index > 0 || others.length > 1">
                    <v-btn color="error" class="ml-2" @click="remove(index, other)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
                  </template>
                  <template v-if="index == others.length - 1">
                    <v-btn color="success" class="ml-2" @click="addMore()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                  </template>
                </div>
              </v-card-text>
            </v-form>
            </ValidationObserver>
          </v-card-text>
      </v-card-text>
      </v-form>
    </v-card>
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

    <!-- Confirmation Dialog -->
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
    <!-- Confirmation Dialog Ends -->
  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
var _ = require('lodash');

export default {
  name: 'Question_7',

  data() {
    return {
      title: '1.7 Guidelines for Accreditation',
      previous: '/client/survey/form/6',
      next: '/client/survey/form/8',
      overlay: false,

      selected: [],

      others: [
        {
          id: null,
          other: null,
        }
      ],

      selected_index: null,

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
    };
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },
  

  created() {
    this.getResponse_1_7();
  },

  beforeDestroy() {
    EventBus.$off('saveOthers');
    EventBus.$off('validateForm');
  },
  

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 1 })
    },

    // saveOthers: _.debounce(() => {
    //   EventBus.$emit('saveOthers');
    // },400),

    activateEventListener(){
      // EventBus.$on('saveOthers', () => {
      //   this.saveReponse_1_7();
      // });
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {      
        //   if(this.formIsValid()){
        //     this.saveReponse_1_7(true)
        //     .then(() => {
        //       this.$router.push(val);
        //     })
        //   }
        //   else{
        //     this.confirmation_dialog.title = 'Fields are required'
        //     this.dialog_validation = true;
        //     this.confirmation_dialog.color = 'red';
        //     this.confirmation_dialog.message = `Please check at least one entry.`;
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

    addMore(){
      this.others.push({ other: null, id: null })
    },

    remove(index, other){
      this.selected_index = index;
      if(other.other){
        this.confirmation_dialog.show = true;
        this.confirmation_dialog.color = 'red';
        this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong class='primary--text'>${other.other}</strong> ?`;
      }
      else{
        this.others.splice(index, 1);
      }
    },
    
    removeConfirmed(){
      this.others.splice(this.selected_index, 1);
      this.confirmation_dialog.show = false;
    },

    formatResponse(value, others){
      try {
        value.forEach(item => {
          this.selected.push(item.answer);
        });
      } catch (error) {
        console.log(error);
      }

      try {
        if(others.length > 0){
          this.others = [];
          others.forEach(other => {
            this.others.push({
              id: other.id,
              other: other.other
            });
          });
        } 
      } catch (error) {
        console.log(error);
      }
    },

    getResponse_1_7(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_1_7')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response, response.data.others);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_1_7(showLoading = false){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_1_7', { selected: this.selected, others: this.others })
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


  watch: {
    selected(value) {
      if(!value.includes('Others')){
        this.others = [
                        {
                          other: '',
                          id: '',
                        }
                      ];
      }
      // this.saveReponse_1_7(true);
    },

    // others: {
    //   deep: true,
    //   handler() {
    //     this.saveOthers();
    //   },
    // },
  },

  computed: {
    responded(){
      if(this.selected.length > 0){
        return true;
      }

      return false;
    },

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
};
</script>

<style lang="scss" scoped>

</style>